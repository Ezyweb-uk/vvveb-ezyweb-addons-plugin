// Ezyweb Addons for Vvveb
// Copyright (C) 2026  Ezyweb.uk
// Licensed under the GNU Affero General Public License v3 or later, see the LICENSE file

// Admin order details: the item Total column is bound to tax_formatted (the line tax) and the
// price under the name to price_tax_formatted (never set). Show the line total and the unit price with tax.
[data-v-order] [data-v-order-product] .total [data-v-order-product-tax_formatted]|innerText = <?php echo Vvveb\escHtml(\EzywebAddons::orderProductAmount($product ?? [], 'total')); ?>
[data-v-order] [data-v-order-product] .price [data-v-order-product-price_tax_formatted]|innerText = <?php echo Vvveb\escHtml(\EzywebAddons::orderProductAmount($product ?? [], 'price_tax')); ?>
// Unit Price: price_formatted is set by the admin controller from the product's current catalogue price
// (the order SQL joins the product table), not the price paid
[data-v-order] [data-v-order-product] .unit-price [data-v-order-product-price_formatted]|innerText = <?php echo Vvveb\escHtml(\EzywebAddons::orderProductAmount($product ?? [], 'price')); ?>
