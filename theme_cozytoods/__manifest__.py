{
    'name': 'Cozy Toods Theme',
    'description': 'A search-led header above a coral-to-amber gradient hero framed by four organically cut photos opens onto a four-product row, a full-width carousel of layered images, a two-by-two feature card grid, and a sticky highlight card beside a scrolling product grid, before closing on a testimonials wall set on the same gradient, with cloud and wave dividers between sections, brush-stroke highlights, and pill-shaped buttons as the recurring visual signature. Playful and warm, product-driven / suited for toy stores, children\'s boutiques, baby and nursery shops, board game retailers, and handmade wooden toy makers',
    'category': 'Theme/Retail',
    'summary': 'Cozy Toods, Startup, Redesign, Creative, Design, Toys, Kids, Children, Playful, Clean, Responsive, Warm',
    'sequence': 287,
    'version': '1.0.0',
    'depends': ['website'],
    'data': [
        'data/generate_primary_template.xml',
        'data/ir_asset.xml',
        'views/global_customizations.xml',
        'views/homepage_customizations.xml',
        'views/images_library.xml',
    ],
    'images': [
        'static/description/cozytoods_cover.webp',
        'static/description/cozytoods_screenshot.webp',
    ],
    'configurator_snippets': {
        'homepage': ['s_gradient', 's_product_list', 's_carousel_multi_images', 's_cards_grid', 's_two_columns_sticky', 's_reviews_wall'],
    },
    'author': 'Odoo S.A.',
    'license': 'LGPL-3',

    'assets': {
        'website.assets_editor': [
            'theme_cozytoods/static/src/js/tour.js',
        ],
    }
}
