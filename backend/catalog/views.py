from django.db.models import Count, F
from django_filters import rest_framework as filters
from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer


class CategoryViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    queryset = Category.objects.annotate(product_count=Count("products"))
    serializer_class = CategorySerializer
    lookup_field = "slug"


class ProductFilter(filters.FilterSet):
    category = filters.CharFilter(field_name="category__slug")
    min_price = filters.NumberFilter(field_name="price", lookup_expr="gte")
    max_price = filters.NumberFilter(field_name="price", lookup_expr="lte")
    on_sale = filters.BooleanFilter(method="filter_on_sale")
    in_stock = filters.BooleanFilter(method="filter_in_stock")

    class Meta:
        model = Product
        fields = ["category", "brand", "is_halal", "is_featured"]

    def filter_on_sale(self, qs, name, value):
        return qs.filter(compare_at_price__gt=F("price")) if value else qs

    def filter_in_stock(self, qs, name, value):
        return qs.filter(stock__gt=0) if value else qs


class ProductViewSet(mixins.ListModelMixin, mixins.RetrieveModelMixin, viewsets.GenericViewSet):
    queryset = Product.objects.select_related("category").prefetch_related("images")
    serializer_class = ProductSerializer
    lookup_field = "slug"
    filterset_class = ProductFilter
    search_fields = ["name", "brand", "description", "category__name"]
    ordering_fields = ["price", "rating", "review_count", "created_at"]
    ordering = ["-created_at"]

    @action(detail=True, methods=["get"])
    def related(self, request, slug=None):
        product = self.get_object()
        qs = (
            self.get_queryset()
            .filter(category=product.category)
            .exclude(pk=product.pk)
            .order_by("-rating", "-review_count")[:4]
        )
        return Response(self.get_serializer(qs, many=True).data)
