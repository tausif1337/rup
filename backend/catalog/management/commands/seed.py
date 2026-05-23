"""Seed the catalog with realistic BD cosmetics + real hosted (Pexels) imagery.

Idempotent: wipes catalog tables and rebuilds. Run with:  python manage.py seed
"""
from datetime import timedelta

from django.core.management.base import BaseCommand
from django.utils import timezone

from catalog.models import Category, Product, ProductImage

PEXELS = "https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=900"

CATEGORIES = [
    ("Skincare", "skincare"),
    ("Makeup", "makeup"),
    ("Haircare", "haircare"),
    ("Men's Grooming", "mens-grooming"),
    ("Halal Beauty", "halal-beauty"),
]

# (slug, name, brand, category_slug, price, compare_at, rating, reviews, halal,
#  featured, [pexels ids], description, how_to_use)
PRODUCTS = [
    ("vitamin-c-serum", "Vitamin C Brightening Serum", "Skin Cafe", "skincare", 720, 850, 4.8, 4, True, True,
     [29745247, 7321655, 33794143],
     "A lightweight 10% vitamin C serum that fades dark spots and evens out dull, sun-stressed skin. Buffered with hyaluronic acid so it stays gentle in Dhaka heat.",
     "Apply 3–4 drops to clean skin every morning before sunscreen. Start every other day if new to vitamin C."),
    ("ha-moisturizer", "Hyaluronic Acid Moisturizer", "Skin Cafe", "skincare", 650, None, 5.0, 2, True, False,
     [36339062, 6690232, 6707140],
     "A gel-cream that pulls water into the skin without a greasy film — comfortable under makeup and through humid afternoons.",
     "Smooth over damp skin morning and night as the last step before sunscreen."),
    ("aloe-vera-gel", "Aloe Vera Soothing Gel", "Rajkonna", "halal-beauty", 350, 420, 5.0, 4, True, True,
     [12304752, 14798567, 12811777],
     "98% aloe gel that calms heat rash, razor burn and post-sun redness. Multi-use for face, body and hair.",
     "Apply a thin layer to clean skin whenever it feels hot or irritated. Keep refrigerated for extra cooling."),
    ("rice-water-cleanser", "Rice Water Facial Cleanser", "Rajkonna", "halal-beauty", 420, None, 4.5, 2, True, False,
     [11179690, 11179695, 9246310],
     "A low-pH rice water gel cleanser that lifts sunscreen and city grime without leaving skin tight or squeaky.",
     "Massage onto damp skin for 30 seconds, then rinse. Use morning and night."),
    ("niacinamide-10", "Niacinamide 10% + Zinc 1%", "The Ordinary", "skincare", 1150, 1350, 4.0, 1, False, True,
     [9774782, 29752560, 3762881],
     "A high-strength niacinamide serum that visibly reduces enlarged pores, shine and uneven texture over a few weeks of use.",
     "Apply a few drops once or twice daily before heavier creams. Do not layer with vitamin C in the same routine."),
    ("ha-2-b5", "Hyaluronic Acid 2% + B5", "The Ordinary", "skincare", 1250, None, 4.8, 4, False, False,
     [4735945, 8140913, 8140908],
     "Three molecular weights of hyaluronic acid plus vitamin B5 for multi-depth hydration that plumps fine lines.",
     "Apply to slightly damp skin before moisturiser, morning and night."),
    ("salicylic-2", "Salicylic Acid 2% Solution", "The Ordinary", "skincare", 1100, None, 3.7, 3, False, False,
     [5240658, 8945928, 9219014],
     "A 2% BHA that goes inside the pore to clear blackheads and calm breakouts. Best for oily, congestion-prone skin.",
     "Apply at night to clean, dry skin. Start 2–3 nights a week and always wear sunscreen the next day."),
    ("cerave-cream", "Moisturizing Cream", "CeraVe", "skincare", 1850, 2150, 4.3, 3, False, True,
     [4173450, 7321496, 5911997],
     "A rich ceramide cream that repairs the moisture barrier overnight. Fragrance-free and dermatologist-recommended for dry, sensitive skin.",
     "Massage onto face and body as needed. Great as a night cream or for AC-dried skin."),
    ("cerave-foaming", "Foaming Facial Cleanser", "CeraVe", "skincare", 1550, None, 4.2, 4, False, False,
     [5241043, 8142195, 3762454],
     "A foaming gel with ceramides and niacinamide that removes oil and sunscreen while keeping the barrier intact.",
     "Lather a small amount on wet skin, rinse with lukewarm water. Use morning and night."),
    ("garnier-sunscreen", "Bright Complete Sunscreen SPF 50", "Garnier", "skincare", 650, 780, 4.5, 4, False, True,
     [16378487, 8157359, 7466763],
     "A non-greasy SPF 50 PA+++ that protects against tanning and dark spots without a white cast — built for strong Bangladesh sun.",
     "Apply two finger-lengths to face and neck 15 minutes before going out. Reapply every 3–4 hours outdoors."),
    ("garnier-micellar", "Micellar Cleansing Water", "Garnier", "skincare", 540, None, 4.5, 2, False, False,
     [4812635, 4812641, 4058765],
     "A no-rinse micellar water that dissolves makeup, kajal and sunscreen in one swipe. Doubles as a first cleanse.",
     "Saturate a cotton pad and wipe across face and eyes. Follow with a face wash for full double-cleansing."),
    ("fit-me-foundation", "Fit Me Matte + Poreless Foundation", "Maybelline New York", "makeup", 950, 1150, 4.3, 3, False, True,
     [27676711, 7256102, 7290626],
     "A natural-matte foundation that blurs pores and holds up against humidity and oil. Shade range tuned for South Asian skin tones.",
     "Dot onto the face and blend outward with a sponge or brush. Build in thin layers for more coverage."),
    ("colossal-kajal", "Colossal Kajal", "Maybelline New York", "makeup", 450, None, 4.6, 5, False, False,
     [2693644, 6713322, 6713323],
     "An intense, smudge-resistant kajal that delivers deep colour for up to 12 hours — an everyday staple.",
     "Line the upper and lower waterline. Smudge immediately for a soft look or leave sharp for definition."),
    ("lakme-lipstick", "9to5 Primer + Matte Lipstick", "Lakmé", "makeup", 750, None, 4.3, 3, False, True,
     [6648498, 6648494, 6648488],
     "A primer-infused matte lipstick that glides on creamy, sets to a velvet finish and survives meals and chai.",
     "Apply directly from the bullet. Blot and reapply once for longer wear."),
    ("lakme-foundation", "Absolute Skin Gloss Foundation", "Lakmé", "makeup", 1350, 1600, 3.0, 1, False, False,
     [7510155, 8990696, 7256073],
     "A serum-foundation that leaves a lit-from-within glow with light-to-medium coverage. Best on normal-to-dry skin.",
     "Blend a few drops over moisturised skin with fingers or a damp sponge."),
    ("loreal-lipstick", "Color Riche Matte Lipstick", "L'Oréal Paris", "makeup", 1250, None, 4.0, 4, False, False,
     [8433369, 7810570, 7256093],
     "A creamy matte lipstick with rich, full-coverage colour and a comfortable, non-drying finish.",
     "Apply from the bullet or with a lip brush for a precise edge."),
    ("ponds-cream", "Bright Beauty Day Cream", "Pond's", "skincare", 480, 560, 4.0, 2, False, False,
     [4841493, 7691162, 9774613],
     "A light day cream with niacinamide and SPF that hydrates and gradually brightens dull spots for an even tone.",
     "Apply every morning as the last step. Add a dedicated sunscreen for long sun exposure."),
    ("himalaya-neem", "Purifying Neem Face Wash", "Himalaya", "skincare", 290, None, 5.0, 2, True, False,
     [9775353, 8160459, 8159659],
     "A neem and turmeric face wash that clears excess oil and helps prevent pimples — a budget staple for acne-prone skin.",
     "Massage onto wet skin and rinse, twice daily. Follow with a moisturiser."),
    ("himalaya-shampoo", "Anti-Hair Fall Shampoo", "Himalaya", "haircare", 510, 620, 3.5, 2, True, False,
     [4154194, 8167172, 7440056],
     "A bhringaraja and butea shampoo that strengthens roots and reduces hair fall from breakage with regular use.",
     "Massage into wet scalp, leave for two minutes, then rinse. Use 3–4 times a week."),
    ("loreal-revitalift", "Revitalift Hyaluronic Serum", "L'Oréal Paris", "skincare", 1950, 2300, 4.3, 3, False, True,
     [5240670, 3762876, 13139108],
     "A 1.5% pure hyaluronic acid serum that replumps skin and softens fine lines within a few weeks. Suitable for all ages.",
     "Apply to clean skin morning and night before moisturiser."),
    ("argan-hair-oil", "Cold Pressed Argan Hair Oil", "Skin Cafe", "haircare", 590, None, 4.6, 3, True, False,
     [17307533, 4408447, 11984292],
     "100% cold-pressed argan oil that tames frizz, adds shine and protects ends from heat and dryness.",
     "Warm 3–4 drops between palms and smooth through damp or dry mid-lengths and ends."),
    ("retinol-serum", "Retinol Night Repair Serum", "Rajkonna", "halal-beauty", 890, 1050, 5.0, 1, True, False,
     [7321654, 11015001, 8945838],
     "An entry-level encapsulated retinol that smooths texture and fades marks while you sleep, with minimal irritation.",
     "Apply a pea-sized amount at night, 2 nights a week to start. Always pair with morning sunscreen."),
    ("ordinary-nmf", "Natural Moisturizing Factors + HA", "The Ordinary", "skincare", 1050, None, 4.5, 2, False, False,
     [10221858, 8490112, 27393234],
     "A non-greasy moisturiser with amino acids and squalane that restores softness and seals in active serums.",
     "Apply as the final skincare step, morning and night."),
    ("garnier-men-acno", "Men Acno Fight Face Wash", "Garnier", "mens-grooming", 380, None, 4.0, 2, False, False,
     [5241030, 9775357, 7623726],
     "A salicylic-acid face wash for men that targets oil, pimples and post-shave grime without over-drying.",
     "Lather on wet face for 30 seconds and rinse, morning and night."),
]


class Command(BaseCommand):
    help = "Seed the catalog with demo cosmetics data."

    def handle(self, *args, **opts):
        ProductImage.objects.all().delete()
        Product.objects.all().delete()
        Category.objects.all().delete()

        cats = {}
        for name, slug in CATEGORIES:
            cats[slug] = Category.objects.create(name=name, slug=slug)

        now = timezone.now()
        for idx, p in enumerate(PRODUCTS):
            (slug, name, brand, cat, price, compare, rating, reviews, halal,
             featured, image_ids, desc, how) = p
            product = Product.objects.create(
                name=name, slug=slug, brand=brand, category=cats[cat],
                description=desc, how_to_use=how,
                price=price, compare_at_price=compare,
                rating=rating, review_count=reviews,
                stock=(idx * 7 % 40) + 5,  # 5–44, deterministic, all in stock
                is_halal=halal, is_featured=featured,
                # Backdate so "newest" ordering is meaningful.
                created_at=now - timedelta(days=idx * 4),
            )
            for order, photo_id in enumerate(image_ids):
                ProductImage.objects.create(
                    product=product, url=PEXELS.format(id=photo_id),
                    alt=f"{name} — {brand}", sort_order=order,
                )

        self.stdout.write(self.style.SUCCESS(
            f"Seeded {Category.objects.count()} categories, "
            f"{Product.objects.count()} products, "
            f"{ProductImage.objects.count()} images."
        ))
