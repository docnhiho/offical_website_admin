<?php

namespace App\Base;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\TimeUtil as TimeUtil;

/**
 * Customize the admin view for this website.
 *
 */
abstract class ViewAdmin extends View
{

    public function __construct()
    {
        parent::__construct();
    }

    /**
     * {@inheritDoc}
     */
    public function render()
    {
        $this->setDefaultData();
        $this->init();

        $dynamicPageContent = '';

        ob_start();
        $this->renderAdminContent();
        $dynamicPageContent = ob_get_contents();
        ob_clean();
        ob_end_flush();

        // For css
        $cssString = '';
        if (!empty($this->metaData->css)) {
            foreach ($this->metaData->css as $r) {
                $r = Css::cast($r);
                if ($r->renderType == Css::RENDER_FILE) {
                    $cssString .= "<style class='styleload' data-href='" . $r->file . "' data-loaded = 'false'></style>\n";
                } else {
                    $cssString .= '<style data-file="' . $r->file . '">' . file_get_contents($r->file) . "</style>\n";
                }
            }
        }

        // For js
        $jsBodyEnd = '';
        if (!empty($this->metaData->js)) {
            foreach ($this->metaData->js as $r) {
                $r = Js::cast($r);
                if ($r->pos == Js::POS_BODY_END) {
                    if ($r->renderType == Js::RENDER_FILE) {
                        $jsBodyEnd .= "<script src='" . $r->file . "' " . (($r->async) ? 'async' : '') . " " . (($r->defer) ? 'defer' : '') . "></script>\n";
                    } else {
                        $jsBodyEnd .= '<script data-file="' . $r->file . '">' . file_get_contents($r->file) . "</script>\n";
                    }
                }
            }
        }

        echo $this->templateHelper->getFromTemplateFile('admin.html', [
            'title'               => $this->metaData->title,
            'author'              => $this->metaData->author,
            'baseurl'             => $this->metaData->baseurl,
            'avatar'              => $this->userInfo['avatar_verysmall'],
            'realname'              => $this->userInfo['name'],
            'nav'                 => $this->getAdminNav(),
            'content'             => $dynamicPageContent,
            'year'                => (new TimeUtil())->setTime(time())->toString('[nam]'),
            'data.css'         => $cssString,
            'data.js_body_end' => $jsBodyEnd,
            'lang'                  => $this->lang

        ]);
    }

    abstract protected function init();

    abstract protected function renderAdminContent(): void;

    abstract protected function breadcumps(): array;

    private function getAdminNav(): string
    {
        $ar_action       = [
            'Overview tag' => [
                'label' => "<span class = 'margin-left submenu-item-subtitle'>Overview</span>",
                'quyen' => 2,
                'link'  => '#'
            ],
            'dashboard' => [
                'label' => "<i class='far fa-home'></i><span class='margin-left submenu-item-title title-active'> Homepage</span>",
                'quyen' => 2,
                'link'  => 'admin/dashboard'
            ],
            'ctaForm' => [
                'label' => "<i class='far fa-home'></i><span class='margin-left submenu-item-title title-active'> Cta Form</span>",
                'quyen' => 2,
                'link'  => 'admin/ctaForm'
            ],
            // 'homepage' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Homepage</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/homepage'
            // ],
            'About livi tag' => [
                'label' => "<span class = 'margin-left submenu-item-subtitle'>About Livi</span>",
                'quyen' => 2,
                'link'  => '#'
            ],
            'company' => [
                'label' => "<i class='far fa-inbox'></i><span class='margin-left submenu-item-title title-active'> Company</span>",
                'quyen' => 2,
                'link'  => 'admin/company'
            ],
            'awards' => [
                'label' => "<i class='fab fa-codepen'></i><span class='margin-left submenu-item-title title-active' > Awards</span>",
                'quyen' => 2,
                'link'  => 'admin/awards'
            ],
            'contact' => [
                'label' => "<i class='fal fa-map-marker-alt'></i><span class='margin-left submenu-item-title title-active'> Contact</span>",
                'quyen' => 2,
                'link'  => 'admin/contact'
            ],


            'CMS tag' => [
                'label' => "<span class = 'margin-left submenu-item-subtitle'>CMS</span>",
                'quyen' => 2,
                'link'  => '#'
            ],
            'technology' => [
                'label' => "<i class='fas fa-network-wired'></i><span class='margin-left submenu-item-title title-active'> R&D Product</span>",
                'quyen' => 2,
                'link'  => 'admin/technology',
                'subMenu' => [
                    'technologyListing'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Listing</span>",
                        'link'  => 'admin/technologyListing'
                    ],
                    'Category'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Category</span>",
                        'link'  => 'admin/technologycategory'
                    ]
                ]
            ],
            'service' => [
                'label' => "<i class='fal fa-layer-group'></i><span class='margin-left submenu-item-title title-active'> Solution & Service</span>",
                'quyen' => 2,
                'link'  => 'admin/service',
                'subMenu' => [
                    'serviceListing'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Listing</span>",
                        'link'  => 'admin/serviceListing'
                    ],
                    'category'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Category</span>",
                        'link'  => 'admin/serviceCategory'
                    ]
                ],
           
            ],
            'mediaList' => [
                'label' => "<i class='far fa-film-alt'></i><span class='margin-left submenu-item-title title-active'>Media list</span>",
                'quyen' => 2,
                'link'  => 'admin/mediaList',
                'subMenu' => [
                    'mediaType'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i>Media type</span>",
                        'link'  => 'admin/mediaType'
                    ],
                    'suggSection'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i>Sugg. section</span>",
                        'link'  => 'admin/suggSection'
                    ],
                   'mediaCtaBanner'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i>CTA banner</span>",
                        'link'  => 'admin/mediaCtaBanner'
                    ],
                ],
           
            ],
            'Setting tag' => [
                'label' => "<span class = 'margin-left submenu-item-subtitle'>Settings</span>",
                'quyen' => 2,
                'link'  => '#'
            ],
            'clients' => [
                'label' => "<i class='fal fa-user-friends'></i><span class='margin-left submenu-item-title title-active'>Clients</span>",
                'quyen' => 2,
                'link'  => 'admin/clients',
                'subMenu' => [
                    'technologyListing'   => [
                        'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i>Brand type</span>",
                        'link'  => 'admin/brandType'
                    ],
                ]
            ],
            'log out' => [
                'label' => "<i class='fa-regular fa-arrow-right-from-bracket'></i><span class='margin-left submenu-item-title title-active'> Logout</span>",
                'quyen' => 2,
                'link'  => 'user/logout'
            ],


            // 'Media list' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Media list</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/dashboard',
            //     'subMenu' => [
            //         'Media type'   => [
            //             'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Media type</span>",
            //             'link'  => 'admin/settingParam'
            //         ] ,
            //         'CTA banner'   => [
            //             'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> CTA banner</span>",
            //             'link'  => 'admin/settingParam'
            //         ]
            //     ]
            // ],
            // 'Setting tag' => [
            //     'label' =>"<span class = 'margin-left submenu-item-subtitle'>Settings</span>",
            //     'quyen' => 2,
            //     'link'  => '#'
            // ],
            // 'Search page' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Search page</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/dashboard'
            // ],
            // 'Account' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Account</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/dashboard'
            // ],
            // 'Clients & Partners' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Clients & Partners</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/dashboard',
            //     'subMenu' => [
            //         'Brand type'   => [
            //             'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Brand type</span>",
            //             'link'  => 'admin/settingParam'
            //         ]
            //     ]
            // ],
            // 'Log out' => [
            //     'label' => "<i class='fa fa-line-chart'></i><span class='margin-left submenu-item-title title-active'> Log out</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/dashboard'
            // ],


            /////////////////////


            // 'setting'   => [
            //     'label'   => "<i class='fa fa-cogs'></i><span class='margin-left submenu-item-title title-active'> Setting</span>",
            //     'quyen'   => 2,
            //     'link'    => 'admin/setting',
            //     'subMenu' => [
            //         'setting_param'   => [
            //             'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Setting param</span>",
            //             'link'  => 'admin/settingParam'
            //         ]

            //     ]
            // ],
            // 'user'      => [
            //     'label' => "<i class='fa fa-users'></i><span class='margin-left submenu-item-title title-active'> User</span>",
            //     'quyen' => 2,
            //     'link'  => 'admin/user'
            // ],
            // 'Technology tag' => [
            //     'label' =>"<p>Technology</p>",
            //     'quyen' => 2,
            //     'link'  => '#'
            // ],
            // 'data'      => [
            //     'label'   => "<i class='fa fa-database'></i><span class='margin-left submenu-item-title title-active'> Data</span>",
            //     'quyen'   => 2,
            //     'link'    => 'admin/data',
            //     'subMenu' => [
            //         'contactForm' => [
            //             'label' => "<span class='submenu-item-child-title title-active'><i class='fa-solid fa-caret-right icon-active'></i> Contact form</span>",
            //             'link'  => 'admin/contactForm'
            //         ]
            //     ]
        ];
        $str_menu        = "";
        $subMenuTemplate = $this->templateHelper->loadTemplate("admin/submenu_item.html");
        $breadcumps      = $this->breadcumps();
        foreach ($ar_action as $key => $value) {
            if ($this->userInfo['role'] >= $value['quyen']) { //có quyền thao tác với chức năng hiện tại
                $temp_current = "";
                if (isset($breadcumps[0]) && $breadcumps[0] == $key) {
                    $temp_current = " active ";
                }
                $str_menu .= "<a class='submenu-item" . $temp_current . "' href='" . $value['link'] . "' disable>" . $value['label'] . "</a>";
                if (!empty($value['subMenu'])) {
                    $subMenu  = $value['subMenu'];
                    $str_menu .= "<div class='admin-submenu-box'>";
                    foreach ($subMenu as $subKey => $subMenuItem) {
                        $str_menu .= $this->templateHelper->getFromTemplate($subMenuTemplate, [
                            'link'         => $subMenuItem['link'],
                            'label'        => $subMenuItem['label'],
                            'active_class' => (isset($breadcumps[1]) && $breadcumps[1] == $subKey) ? ' active ' : '',
                        ]);
                    }
                    $str_menu .= "</div>";
                }
            }
        }
        return $str_menu;
    }

    private function setDefaultData()
    {
        // For metadata
        $this->metaData->author = 'Light Vision';
        $this->metaData->title  = 'Admin';

        // For css
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/lib.min.css", Css::RENDER_PLAIN);
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/common.min.css", Css::RENDER_PLAIN);
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/admin_lib.min.css', Css::RENDER_PLAIN);
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . 'css/admin/common.min.css', Css::RENDER_FILE);

        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/jquery-3.6.0.min.js");
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/common.js");
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/mustache.js");
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/admin/common.js');
        $this->metaData->addJS(MetaData::ASSET_FOLDER . 'js/config.js');

    }
}
