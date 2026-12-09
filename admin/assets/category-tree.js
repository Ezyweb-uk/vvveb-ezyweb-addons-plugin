/*
 * Ezyweb Addons for Vvveb
 *
 * Copyright (C) 2026  Ezyweb.uk
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */


/*
 * Admin category trees (Products › Categories, Posts › Categories): expand and collapse.
 *
 * Vvveb 1.0.9.0's toggleAll() looks for an <i> icon in the button above the tree, but the
 * button now holds an <svg>, so it throws before expanding anything. This replaces it, and
 * keeps the button's icon and title in step with the tree.
 */
(function () {
	'use strict';

	var tree = document.getElementById('taxonomies');

	if (!tree || !window.jQuery || !jQuery.fn.nestable || tree.dataset.ezyTreeFix) {
		return;
	}

	tree.dataset.ezyTreeFix = '1';

	var toggle = tree.querySelector('button[onclick^="toggleAll"]');

	// parents (items with a sub-list) that are closed
	function anyClosed() {
		return !!tree.querySelector('li.dd-item.dd-collapsed');
	}

	function hasParents() {
		return !!tree.querySelector('li.dd-item > ol.dd-list');
	}

	function refresh() {
		tree.querySelectorAll('li.dd-item > button[data-action="expand"]:not([title])').forEach(function (b) {
			b.title = 'Show sub-categories';
		});
		tree.querySelectorAll('li.dd-item > button[data-action="collapse"]:not([title])').forEach(function (b) {
			b.title = 'Hide sub-categories';
		});

		if (toggle) {
			var open = hasParents() && !anyClosed();
			toggle.classList.toggle('ezy-tree-open', open);
			toggle.title = open ? 'Collapse all' : 'Expand all';
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		}
	}

	window.toggleAll = function () {
		jQuery(tree).nestable(anyClosed() ? 'expandAll' : 'collapseAll');
		refresh();
	};

	// one item opened or closed, a child added, or an item dragged
	tree.addEventListener('click', function (e) {
		if (e.target.closest('button[data-action], .dd3-buttons button')) {
			setTimeout(refresh, 0);
		}
	});
	tree.addEventListener('mouseup', function () {
		setTimeout(refresh, 0);
	});

	refresh();
})();
