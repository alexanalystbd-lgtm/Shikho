export interface ElementorTemplatePack {
  id: string;
  filename: string;
  title: string;
  libraryLocation: string;
  templateType: 'header' | 'footer' | 'page';
  widgetsUsed: string[];
  description: string;
  json: Record<string, unknown>;
}

const uid = (prefix: string, idx: number) => `${prefix}${idx.toString(16).padStart(4, '0')}`;

export function getElementorTemplatePacks(): ElementorTemplatePack[] {
  const uaeHeader: ElementorTemplatePack = {
    id: 'uae-header',
    filename: 'expose-uae-header-template.json',
    title: 'UAE Custom Header Template',
    libraryLocation: 'UAE → Header & Footer Builder (Save to UAE Library)',
    templateType: 'header',
    widgetsUsed: ['uael-retina-logo', 'uael-nav-menu', 'button'],
    description:
      'Single-row Flexbox Container header using UAE Retina Logo, UAE Navigation Menu, and Login/Sign Up CTA Button. Zero HTML widgets or Atomic elements.',
    json: {
      version: '0.4',
      title: 'Expose UAE Header',
      type: 'header',
      content: [
        {
          id: uid('hdr', 1),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_justify_content: 'space-between',
            flex_align_items: 'center',
            padding: { unit: 'px', top: '14', right: '24', bottom: '14', left: '24', isLinked: false },
            background_background: 'classic',
            background_color: '#FFFFFF',
            border_border: 'solid',
            border_width: { unit: 'px', top: '0', right: '0', bottom: '1', left: '0', isLinked: false },
            border_color: '#E2E8F0',
          },
          elements: [
            {
              id: uid('hdr', 2),
              elType: 'widget',
              widgetType: 'uael-retina-logo',
              settings: {
                logo_text: 'Expose',
                align: 'left',
                typography_typography: 'custom',
                typography_font_family: 'Baloo Da 2',
              },
            },
            {
              id: uid('hdr', 3),
              elType: 'widget',
              widgetType: 'uael-nav-menu',
              settings: {
                menu: 'expose-main-menu',
                layout: 'horizontal',
                align_items: 'center',
                menu_typography_typography: 'custom',
                menu_typography_font_family: 'DM Sans',
                color_menu_item: '#1F243D',
                color_menu_item_hover: '#C02080',
                color_menu_item_active: '#C02080',
              },
            },
            {
              id: uid('hdr', 4),
              elType: 'container',
              isInner: true,
              settings: {
                content_width: 'full',
                flex_direction: 'row',
                flex_align_items: 'center',
                flex_gap: { unit: 'px', size: 12 },
              },
              elements: [
                {
                  id: uid('hdr', 6),
                  elType: 'widget',
                  widgetType: 'button',
                  settings: {
                    text: 'লগ ইন / সাইন আপ',
                    background_color: '#FFFFFF',
                    button_text_color: '#4A67F5',
                    button_background_hover_color: '#4A67F5',
                    hover_color: '#FFFFFF',
                    border_border: 'solid',
                    border_width: { unit: 'px', top: '1.5', right: '1.5', bottom: '1.5', left: '1.5', isLinked: true },
                    border_color: '#4A67F5',
                    border_radius: { unit: 'px', top: '12', right: '12', bottom: '12', left: '12', isLinked: true },
                  },
                },
              ],
            },
          ],
        },
      ],
      page_settings: {},
    },
  };

  const uaeFooter: ElementorTemplatePack = {
    id: 'uae-footer',
    filename: 'expose-uae-footer-template.json',
    title: 'UAE Custom Footer Template',
    libraryLocation: 'UAE → Header & Footer Builder (Save to UAE Library)',
    templateType: 'footer',
    widgetsUsed: ['heading', 'text-editor', 'social-icons', 'icon-list', 'button'],
    description:
      'Soft ice-blue 5-column Flexbox Container footer with brand info, Quick Links, Useful Links, Legal Links, and App CTA. Built strictly with native containers and widgets.',
    json: {
      version: '0.4',
      title: 'Expose UAE Footer',
      type: 'footer',
      content: [
        {
          id: uid('ftr', 1),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_justify_content: 'space-between',
            flex_wrap: 'wrap',
            flex_gap: { unit: 'px', size: 32 },
            padding: { unit: 'px', top: '56', right: '24', bottom: '40', left: '24', isLinked: false },
            background_background: 'classic',
            background_color: '#EAEFF7',
          },
          elements: [
            {
              id: uid('ftr', 2),
              elType: 'container',
              isInner: true,
              settings: {
                flex_direction: 'column',
                width: { unit: '%', size: 24 },
              },
              elements: [
                {
                  id: uid('ftr', 3),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: {
                    title: 'Expose',
                    header_size: 'h3',
                    title_color: '#233488',
                  },
                },
                {
                  id: uid('ftr', 4),
                  elType: 'widget',
                  widgetType: 'text-editor',
                  settings: {
                    editor: '<p>Learn Today. Achieve Tomorrow. Your trusted platform for handnotes, PDFs, admission, and career preparation.</p>',
                    text_color: '#4B526E',
                  },
                },
                {
                  id: uid('ftr', 5),
                  elType: 'widget',
                  widgetType: 'social-icons',
                  settings: {
                    social_icon_list: [
                      { social_icon: { value: 'fab fa-facebook-f', library: 'fa-brands' } },
                      { social_icon: { value: 'fab fa-youtube', library: 'fa-brands' } },
                      { social_icon: { value: 'fab fa-telegram-plane', library: 'fa-brands' } },
                    ],
                  },
                },
              ],
            },
            {
              id: uid('ftr', 6),
              elType: 'container',
              isInner: true,
              settings: { flex_direction: 'column', width: { unit: '%', size: 16 } },
              elements: [
                {
                  id: uid('ftr', 7),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Quick Links', header_size: 'h4', title_color: '#1E2557' },
                },
                {
                  id: uid('ftr', 8),
                  elType: 'widget',
                  widgetType: 'icon-list',
                  settings: {
                    icon_list: [
                      { text: 'Home', link: { url: '/' } },
                      { text: 'Ebooks & Handnotes', link: { url: '/ebooks/' } },
                      { text: 'Academic Notes', link: { url: '/academic/' } },
                      { text: 'Admission Circulars', link: { url: '/admission/' } },
                    ],
                  },
                },
              ],
            },
            {
              id: uid('ftr', 9),
              elType: 'container',
              isInner: true,
              settings: { flex_direction: 'column', width: { unit: '%', size: 16 } },
              elements: [
                {
                  id: uid('ftr', 10),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Useful Links', header_size: 'h4', title_color: '#1E2557' },
                },
                {
                  id: uid('ftr', 11),
                  elType: 'widget',
                  widgetType: 'icon-list',
                  settings: {
                    icon_list: [
                      { text: 'Job Circular', link: { url: '/job-circular/' } },
                      { text: 'Model Test', link: { url: '/model-test/' } },
                      { text: 'Free Resources', link: { url: '/free-resources/' } },
                      { text: 'Contact Us', link: { url: '/contact/' } },
                    ],
                  },
                },
              ],
            },
            {
              id: uid('ftr', 12),
              elType: 'container',
              isInner: true,
              settings: { flex_direction: 'column', width: { unit: '%', size: 16 } },
              elements: [
                {
                  id: uid('ftr', 13),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Legal', header_size: 'h4', title_color: '#1E2557' },
                },
                {
                  id: uid('ftr', 14),
                  elType: 'widget',
                  widgetType: 'icon-list',
                  settings: {
                    icon_list: [
                      { text: 'Privacy Policy', link: { url: '/privacy-policy/' } },
                      { text: 'Terms & Conditions', link: { url: '/terms/' } },
                      { text: 'Refund Policy', link: { url: '/refund-policy/' } },
                    ],
                  },
                },
              ],
            },
            {
              id: uid('ftr', 15),
              elType: 'container',
              isInner: true,
              settings: { flex_direction: 'column', width: { unit: '%', size: 20 } },
              elements: [
                {
                  id: uid('ftr', 16),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Download Our App', header_size: 'h4', title_color: '#1E2557' },
                },
                {
                  id: uid('ftr', 17),
                  elType: 'widget',
                  widgetType: 'button',
                  settings: {
                    text: 'Coming Soon',
                    background_color: '#FFFFFF',
                    button_text_color: '#1E2557',
                  },
                },
              ],
            },
          ],
        },
      ],
      page_settings: {},
    },
  };

  const homepage: ElementorTemplatePack = {
    id: 'homepage',
    filename: 'expose-homepage-elementor.json',
    title: 'Expose Homepage (Shikho-Inspired)',
    libraryLocation: 'Templates → Saved Templates → Import Templates',
    templateType: 'page',
    widgetsUsed: [
      'heading',
      'text-editor',
      'button',
      'image',
      'search-form',
      'uael-infobox',
      'woocommerce-products',
      'uael-posts',
      'icon-list',
      'form',
    ],
    description:
      'Complete Homepage layout using native Flexbox Containers (`elType: container`) only: Hero split, Search bar, 6 Category Infoboxes (UAE), Popular Ebooks & Handnotes Grid, Admission & Job Circular feeds, Free Resources & Model Test split, Why Choose Expose, and Newsletter Form.',
    json: {
      version: '0.4',
      title: 'Expose Homepage',
      type: 'page',
      content: [
        // 1. Hero Container
        {
          id: uid('hom', 1),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_align_items: 'center',
            min_height: { unit: 'px', size: 460 },
            padding: { unit: 'px', top: '48', right: '24', bottom: '64', left: '24', isLinked: false },
            background_background: 'gradient',
            background_color: '#DBEAFE',
            background_color_b: '#FCE7F3',
          },
          elements: [
            {
              id: uid('hom', 2),
              elType: 'container',
              isInner: true,
              settings: { flex_direction: 'column', width: { unit: '%', size: 55 }, flex_gap: { unit: 'px', size: 16 } },
              elements: [
                {
                  id: uid('hom', 3),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: {
                    title: 'From School to Career',
                    header_size: 'h1',
                    title_color: '#0F275C',
                  },
                },
                {
                  id: uid('hom', 4),
                  elType: 'widget',
                  widgetType: 'text-editor',
                  settings: {
                    editor: '<p>Collect Handnotes & PDFs with top resources and updates</p>',
                    text_color: '#D91E63',
                  },
                },
                {
                  id: uid('hom', 5),
                  elType: 'container',
                  isInner: true,
                  settings: { flex_direction: 'row', flex_gap: { unit: 'px', size: 12 } },
                  elements: [
                    {
                      id: uid('hom', 6),
                      elType: 'widget',
                      widgetType: 'button',
                      settings: {
                        text: 'Explore Ebooks',
                        link: { url: '/ebooks/' },
                        background_color: '#C02080',
                        button_background_hover_color: '#9E1667',
                        button_text_color: '#FFFFFF',
                      },
                    },
                    {
                      id: uid('hom', 7),
                      elType: 'widget',
                      widgetType: 'button',
                      settings: {
                        text: 'Latest Job Circular',
                        link: { url: '/job-circular/' },
                        background_color: '#FFFFFF',
                        button_text_color: '#C02080',
                        border_border: 'solid',
                        border_color: '#C02080',
                        button_background_hover_color: '#C02080',
                        hover_color: '#FFFFFF',
                      },
                    },
                  ],
                },
              ],
            },
            {
              id: uid('hom', 8),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 45 } },
              elements: [
                {
                  id: uid('hom', 9),
                  elType: 'widget',
                  widgetType: 'image',
                  settings: { image_size: 'large' },
                },
              ],
            },
          ],
        },
        // 2. Search Bar Container
        {
          id: uid('hom', 10),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 860 },
            padding: { unit: 'px', top: '16', right: '20', bottom: '16', left: '20', isLinked: false },
            margin: { unit: 'px', top: '-32', right: '0', bottom: '32', left: '0', isLinked: false },
            background_background: 'classic',
            background_color: '#FFFFFF',
            border_radius: { unit: 'px', top: '16', right: '16', bottom: '16', left: '16', isLinked: true },
          },
          elements: [
            {
              id: uid('hom', 11),
              elType: 'widget',
              widgetType: 'search-form',
              settings: {
                placeholder: 'আপনি কী খুঁজছেন? Ebook, Notes, Job Circular...',
                button_text: 'Search',
              },
            },
          ],
        },
        // 3. 6-Column Categories Container
        {
          id: uid('hom', 12),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'column',
            padding: { unit: 'px', top: '24', right: '24', bottom: '32', left: '24', isLinked: false },
          },
          elements: [
            {
              id: uid('hom', 13),
              elType: 'widget',
              widgetType: 'heading',
              settings: {
                title: 'আপনার প্রয়োজন অনুযায়ী বিভাগ বেছে নিন',
                header_size: 'h2',
                align: 'center',
                title_color: '#0F275C',
              },
            },
            {
              id: uid('hom', 14),
              elType: 'container',
              isInner: true,
              settings: {
                flex_direction: 'row',
                flex_wrap: 'wrap',
                flex_gap: { unit: 'px', size: 16 },
              },
              elements: [
                {
                  id: uid('hom', 15),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'School', infobox_description: 'Class 6–10' },
                },
                {
                  id: uid('hom', 16),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'College', infobox_description: 'HSC' },
                },
                {
                  id: uid('hom', 17),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'University Admission', infobox_description: 'DU, RU, CU, JU' },
                },
                {
                  id: uid('hom', 18),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'Medical Admission', infobox_description: 'MBBS & Dental' },
                },
                {
                  id: uid('hom', 19),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'Engineering Admission', infobox_description: 'BUET & CKRUET' },
                },
                {
                  id: uid('hom', 20),
                  elType: 'widget',
                  widgetType: 'uael-infobox',
                  settings: { infobox_title: 'Job Preparation', infobox_description: 'BCS & Bank' },
                },
              ],
            },
          ],
        },
        // 4. Popular Ebooks & Handnotes Grid
        {
          id: uid('hom', 21),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'column',
            padding: { unit: 'px', top: '24', right: '24', bottom: '40', left: '24', isLinked: false },
          },
          elements: [
            {
              id: uid('hom', 22),
              elType: 'widget',
              widgetType: 'heading',
              settings: { title: 'জনপ্রিয় Ebook ও Handnotes', header_size: 'h2', title_color: '#0F275C' },
            },
            {
              id: uid('hom', 23),
              elType: 'widget',
              widgetType: 'woocommerce-products',
              settings: { columns: '4', rows: '1', paginate: 'no' },
            },
          ],
        },
        // 5. Admission & Job Circulars Split
        {
          id: uid('hom', 24),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_gap: { unit: 'px', size: 24 },
            padding: { unit: 'px', top: '16', right: '24', bottom: '40', left: '24', isLinked: false },
          },
          elements: [
            {
              id: uid('hom', 25),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 50 }, background_color: '#FFFFFF', padding: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true } },
              elements: [
                {
                  id: uid('hom', 26),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'সর্বশেষ ভর্তি বিজ্ঞপ্তি', header_size: 'h3', title_color: '#0F275C' },
                },
                {
                  id: uid('hom', 27),
                  elType: 'widget',
                  widgetType: 'uael-posts',
                  settings: { post_type_filter: 'admission_circular', posts_per_page: 3 },
                },
              ],
            },
            {
              id: uid('hom', 28),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 50 }, background_color: '#FFFFFF', padding: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true } },
              elements: [
                {
                  id: uid('hom', 29),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'সর্বশেষ চাকরির বিজ্ঞপ্তি', header_size: 'h3', title_color: '#0F275C' },
                },
                {
                  id: uid('hom', 30),
                  elType: 'widget',
                  widgetType: 'uael-posts',
                  settings: { post_type_filter: 'job_circular', posts_per_page: 3 },
                },
              ],
            },
          ],
        },
        // 6. Newsletter Form Container
        {
          id: uid('hom', 31),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_gap: { unit: 'px', size: 24 },
            padding: { unit: 'px', top: '16', right: '24', bottom: '56', left: '24', isLinked: false },
          },
          elements: [
            {
              id: uid('hom', 32),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 65 }, flex_direction: 'row', flex_gap: { unit: 'px', size: 16 } },
              elements: [
                { id: uid('hom', 33), elType: 'widget', widgetType: 'icon-box', settings: { title_text: 'Quality Study Materials' } },
                { id: uid('hom', 34), elType: 'widget', widgetType: 'icon-box', settings: { title_text: 'Verified Job Information' } },
                { id: uid('hom', 35), elType: 'widget', widgetType: 'icon-box', settings: { title_text: 'Affordable Digital Books' } },
                { id: uid('hom', 36), elType: 'widget', widgetType: 'icon-box', settings: { title_text: 'Easy Download System' } },
              ],
            },
            {
              id: uid('hom', 37),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 35 }, background_color: '#0F275C', padding: { unit: 'px', top: '24', right: '24', bottom: '24', left: '24', isLinked: true } },
              elements: [
                {
                  id: uid('hom', 38),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Stay Updated', header_size: 'h3', title_color: '#FFFFFF' },
                },
                {
                  id: uid('hom', 39),
                  elType: 'widget',
                  widgetType: 'form',
                  settings: {
                    form_name: 'Expose Newsletter',
                    button_text: 'Subscribe',
                    form_fields: [
                      { custom_id: 'email', field_type: 'email', placeholder: 'Enter your email address', required: 'true' },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
      page_settings: {},
    },
  };

  const jobCircularPage: ElementorTemplatePack = {
    id: 'job-circular-page',
    filename: 'expose-job-circular-page-elementor.json',
    title: 'Job Circulars Page (View & Post Circulars)',
    libraryLocation: 'Templates → Saved Templates → Import Templates',
    templateType: 'page',
    widgetsUsed: ['heading', 'text-editor', 'search-form', 'uael-posts', 'form'],
    description:
      'Dedicated Job Circular directory page using native UAE Posts widget (filtered by `job_circular` CPT) plus an Elementor Pro Frontend Submission / Circular Post Form container.',
    json: {
      version: '0.4',
      title: 'Expose Job Circulars Page',
      type: 'page',
      content: [
        {
          id: uid('job', 1),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'column',
            padding: { unit: 'px', top: '48', right: '24', bottom: '48', left: '24', isLinked: false },
            flex_gap: { unit: 'px', size: 24 },
          },
          elements: [
            {
              id: uid('job', 2),
              elType: 'widget',
              widgetType: 'heading',
              settings: { title: 'Latest Job & Career Circulars', header_size: 'h1', title_color: '#0F275C' },
            },
            {
              id: uid('job', 3),
              elType: 'widget',
              widgetType: 'search-form',
              settings: { placeholder: 'Search BCS, Bank, Ministry, or Teaching jobs...' },
            },
            {
              id: uid('job', 4),
              elType: 'widget',
              widgetType: 'uael-posts',
              settings: {
                post_type_filter: 'job_circular',
                posts_per_page: 12,
                show_filters: 'yes',
                taxonomy_filter: 'job_category',
              },
            },
            {
              id: uid('job', 5),
              elType: 'container',
              isInner: true,
              settings: {
                background_color: '#FFFFFF',
                padding: { unit: 'px', top: '32', right: '32', bottom: '32', left: '32', isLinked: true },
              },
              elements: [
                {
                  id: uid('job', 6),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Submit a New Job Circular', header_size: 'h2', title_color: '#0F275C' },
                },
                {
                  id: uid('job', 7),
                  elType: 'widget',
                  widgetType: 'form',
                  settings: {
                    form_name: 'Submit Job Circular',
                    button_text: 'Publish Job Circular',
                    form_fields: [
                      { custom_id: 'job_title', field_type: 'text', field_label: 'Circular Title', required: 'true' },
                      { custom_id: 'organization', field_type: 'text', field_label: 'Organization Name', required: 'true' },
                      { custom_id: 'deadline', field_type: 'date', field_label: 'Application Deadline', required: 'true' },
                      { custom_id: 'details', field_type: 'textarea', field_label: 'Requirements & Apply Link', required: 'true' },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
      page_settings: {},
    },
  };

  const contactPage: ElementorTemplatePack = {
    id: 'contact-page',
    filename: 'expose-contact-page-elementor.json',
    title: 'Contact Page (Elementor Pro Form)',
    libraryLocation: 'Templates → Saved Templates → Import Templates',
    templateType: 'page',
    widgetsUsed: ['heading', 'text-editor', 'icon-box', 'form'],
    description:
      '2-column Flexbox Container Contact Page featuring support details on the left and the native Elementor Pro Form widget on the right.',
    json: {
      version: '0.4',
      title: 'Expose Contact Page',
      type: 'page',
      content: [
        {
          id: uid('cnt', 1),
          elType: 'container',
          isInner: false,
          settings: {
            content_width: 'boxed',
            boxed_width: { unit: 'px', size: 1240 },
            flex_direction: 'row',
            flex_gap: { unit: 'px', size: 32 },
            padding: { unit: 'px', top: '56', right: '24', bottom: '56', left: '24', isLinked: false },
          },
          elements: [
            {
              id: uid('cnt', 2),
              elType: 'container',
              isInner: true,
              settings: { width: { unit: '%', size: 42 }, flex_direction: 'column', flex_gap: { unit: 'px', size: 16 } },
              elements: [
                {
                  id: uid('cnt', 3),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Contact Expose Support', header_size: 'h1', title_color: '#0F275C' },
                },
                {
                  id: uid('cnt', 4),
                  elType: 'widget',
                  widgetType: 'icon-box',
                  settings: { title_text: 'Student & PDF Helpdesk', description_text: 'support@expose-edu.com' },
                },
                {
                  id: uid('cnt', 5),
                  elType: 'widget',
                  widgetType: 'icon-box',
                  settings: { title_text: 'Job Circular Submissions', description_text: 'circulars@expose-edu.com' },
                },
              ],
            },
            {
              id: uid('cnt', 6),
              elType: 'container',
              isInner: true,
              settings: {
                width: { unit: '%', size: 58 },
                background_color: '#FFFFFF',
                padding: { unit: 'px', top: '32', right: '32', bottom: '32', left: '32', isLinked: true },
              },
              elements: [
                {
                  id: uid('cnt', 7),
                  elType: 'widget',
                  widgetType: 'heading',
                  settings: { title: 'Send Us a Message', header_size: 'h2', title_color: '#0F275C' },
                },
                {
                  id: uid('cnt', 8),
                  elType: 'widget',
                  widgetType: 'form',
                  settings: {
                    form_name: 'Contact Form',
                    button_text: 'Send Message',
                    form_fields: [
                      { custom_id: 'name', field_type: 'text', field_label: 'Full Name', required: 'true' },
                      { custom_id: 'email', field_type: 'email', field_label: 'Email Address', required: 'true' },
                      { custom_id: 'phone', field_type: 'tel', field_label: 'Phone Number' },
                      { custom_id: 'subject', field_type: 'text', field_label: 'Subject', required: 'true' },
                      { custom_id: 'message', field_type: 'textarea', field_label: 'Message', required: 'true' },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
      page_settings: {},
    },
  };

  return [uaeHeader, uaeFooter, homepage, jobCircularPage, contactPage];
}
