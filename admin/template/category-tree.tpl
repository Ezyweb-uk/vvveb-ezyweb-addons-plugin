// Ezyweb Addons for Vvveb
// Copyright (C) 2026  Ezyweb.uk
// Licensed under the GNU Affero General Public License v3 or later, see the LICENSE file

// expand/collapse arrows and the expand all button on admin category trees (Products and Posts › Categories)
// added at the end of <body>, after the page's own script that defines toggleAll() and starts nestable
body|append = <?php echo \EzywebAddons::categoryTreeAssets();?>
