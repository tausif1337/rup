from rest_framework import serializers

from .models import Category, Product, ProductImage


class CategorySerializer(serializers.ModelSerializer):
    product_count = serializers.IntegerField(read_only=True, required=False)

    class Meta:
        model = Category
        fields = ("id", "name", "slug", "product_count")


class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = ("id", "url", "alt", "sort_order")


class ProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)
    category = CategorySerializer(read_only=True)
    on_sale = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = (
            "id", "name", "slug", "brand", "category", "description", "how_to_use",
            "price", "compare_at_price", "on_sale", "rating", "review_count",
            "stock", "is_halal", "is_featured", "images", "created_at",
        )

    def get_on_sale(self, obj) -> bool:
        return bool(obj.compare_at_price and obj.compare_at_price > obj.price)
