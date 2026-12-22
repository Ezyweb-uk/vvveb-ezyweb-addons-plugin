// Ezyweb Addons for Vvveb
// Copyright (C) 2026  Ezyweb.uk
// Licensed under the GNU Affero General Public License v3 or later, see the LICENSE file

/* Product image alt text (ezyweb_addons product_image_alt).
   Core app/template/components/product.tpl sets only the src of the product page gallery images, so their
   alt stays empty. The products component (listings, related products) already uses the name.
   Vvveb issue #563. */

[data-v-component-product] img[data-v-product-main-image]|alt = $product['name']
[data-v-component-product] [data-v-product-images] img[data-v-product-image-src]|alt = $product['name']
