/** @odoo-module */

import * as wTourUtils from '@website/js/tours/tour_utils';

const snippets = [
    {
        id: 's_gradient',
        name: 'Gradient Intro',
        groupName: "Intro",
    },
    {
        id: 's_product_list',
        name: 'Items',
        groupName: "eCommerce",
    },
    {
        id: 's_carousel_multi_images',
        name: 'Carousel with images',
        groupName: "Content",
    },
    {
        id: 's_cards_grid',
        name: 'Cards Grid',
        groupName: "Columns",
    },
    {
        id: 's_two_columns_sticky',
        name: 'Columns with Sticky',
        groupName: "Columns",
    },
    {
        id: 's_reviews_wall',
        name: 'Reviews Wall',
        groupName: "People",
    },
];

wTourUtils.registerThemeHomepageTour("cozytoods_tour", () => [
    wTourUtils.assertCssVariable('--color-palettes-name', '"cozy"'),
    ...wTourUtils.insertSnippet(snippets[0]),
    ...wTourUtils.clickOnText(snippets[0], 'h1', 'top'),
    wTourUtils.goBackToBlocks(),
    ...wTourUtils.insertSnippet(snippets[1]),
    ...wTourUtils.insertSnippet(snippets[2]),
    ...wTourUtils.insertSnippet(snippets[3]),
    ...wTourUtils.clickOnSnippet(snippets[3]),
    wTourUtils.changeBackgroundColor(),
    wTourUtils.goBackToBlocks(),
    ...wTourUtils.insertSnippet(snippets[4]),
    ...wTourUtils.insertSnippet(snippets[5]),
]);
