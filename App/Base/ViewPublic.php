<?php

namespace App\Base;

use App\Base\View\MetaData as MetaData;
use App\Base\View\Company as Company;
use App\Base\View\PageSetting as PageSetting;
use App\Base\View\Css as Css;
use App\Base\View\Js as Js;
use App\Helper\TimeUtil as TimeUtil;
use App\Helper\UrlUtil;

/**
 * Customize the public view for this website.
 *
 */
abstract class ViewPublic extends View {

    /**
     * Base infomation for pages of web
     * @var View\MetaData metaData as base infomation for pages of web, such as: title, description...
     */
    protected MetaData $metaData;
    protected Company $companyInfo;
    protected PageSetting $pageSetting;

    /**
     * Template helper
     * @var \App\Helper\TemplateUtil Template helper to render the html content with binding data from php
     */
    protected \App\Helper\TemplateUtil $templateHelper;

    /**
     * Information of logged in user
     * @var array Contain information of logged in user, such as:
     * <pre>
     * - id
     * - username
     * - name
     * - role
     * - gender
     * - avatar_verysmall
     * - is_admin
     * ...
     * </pre>
     * Note: it is NOT contain sensitive information such as: password
     */
    public array $userInfo            = [];
    public string $headerSearchAction  = 'post/search';
    public string $headerSearchKeyword = '';

    public function __construct() {
        parent::__construct();
        $this->templateHelper = new \App\Helper\TemplateUtil();
        $this->metaData       = new MetaData();
        $this->companyInfo    = new Company();
        $this->pageSetting    = new PageSetting();
    }

    /**
     * {@inheritDoc}
     */
    public function render() {
        $this->setDefaultData();
        $this->init();
        $this->autoFillMetaData();

        $dynamicPageContent = '';

        ob_start();
        $this->renderMain();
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

        // For header user part
        $headerUserArea = '';
        if (empty($this->userInfo)) {
            // no logged in
            $headerUserArea = $this->templateHelper->getFromTemplateFile('_public/header_user_client.html',[
                'redirect_login' => base64_encode(UrlUtil::getFullUrl())
            ]);
        } else {
            // logged in
            $headerUserArea = $this->templateHelper->getFromTemplateFile('_public/header_user_logged_in.html', [
                'avatar'           => $this->userInfo['avatar_verysmall'],
                'goto_admin_class' => $this->userInfo['role'] > 1 ? '' : 'hide'
            ]);
        }
        $renderData = [
            'author'                => $this->metaData->author,
            'title'                 => $this->metaData->title,
            'dc_source'             => $this->metaData->dcSource,
            'dc_creator'            => $this->metaData->dcCreator,
            'description'           => $this->metaData->description,
            'keyword'               => $this->metaData->keyWord,
            'og_sitename'           => $this->metaData->ogSitename,
            'og_url'                => $this->metaData->url,
            'og_title'              => $this->metaData->ogTitle,
            'og_description'        => $this->metaData->ogDescription,
            'og_image'              => $this->metaData->ogImage,
            'baseurl'               => $this->metaData->baseurl,
            'canoncial'             => $this->metaData->canocialUrl,
            'menu_active'           => json_encode($this->getHeaderMenuActive()),
            'header_search_action'  => $this->headerSearchAction,
            'header_search_keyword' => $this->headerSearchKeyword,
            'header_user_area'      => $headerUserArea,
            'dynamic_content'       => $dynamicPageContent,
            'company_name'          => $this->companyInfo->name,
            'company_address'       => $this->companyInfo->address,
            'company_phone'         => $this->companyInfo->phone,
            'company_email'         => $this->companyInfo->email,
            'year'                  => (new TimeUtil())->setTime(time())->toString('[nam]'),
            'pageSetting_gaShow'    => $this->pageSetting->gaShow ? '1' : '0',
            'pageSetting_gaID'      => $this->pageSetting->gaID,
            'data.css'              => $cssString,
            'data.js_body_end'      => $jsBodyEnd,
            'lang'                  => $this->lang
        ];

        // Tính và thêm class active cho menu
        $menuMixed = [];
        foreach ($this->getHeaderMenuActive() as $key => $value) {
            if ($key === 0) {
                $menuMixed[] = $value;
            } else {
                $menuMixed[] = $menuMixed[$key - 1] . '-' . $value;
            }
        }

        foreach($menuMixed as $menuActiveKey){
            $renderData['header-item-menu-active-' . $menuActiveKey] = 'active';
        }

        echo $this->templateHelper->getFromTemplateFile('public.html', $renderData);
    }

    protected function renderPaging(\App\Helper\PagingUtil $paging, callable $calcHref): string {
        if (empty($paging->getListPage()) || $paging->getTotalPage() < 2) {
            return '';
        }
        $strPages = '';
        $t        = $this->templateHelper->loadTemplate('_public/paging_item.html');
        foreach ($paging->getListPage() as $page) {
            $href     = $calcHref($page);
            $strPages .= $this->templateHelper->getFromTemplate($t, [
                'href'         => $href,
                'idx_page'     => $page,
                'active_class' => $page == $paging->getCurrentPage() ? 'active' : '',
            ]);
        }
        return $this->templateHelper->getFromTemplateFile('_public/paging.html', [
            'pages' => $strPages
        ]);
    }

    abstract protected function init();

    abstract protected function renderMain();

    protected function getHeaderMenuActive(): array {
        return ['home'];
    }

    private function autoFillMetaData() {
        if ($this->metaData->ogTitle === '') {
            $this->metaData->ogTitle = $this->metaData->title;
        }
        if ($this->metaData->ogDescription === '') {
            $this->metaData->ogDescription = $this->metaData->description;
        }
    }

    private function setDefaultData() {
        // For metadata
        $this->metaData->author      = 'LightVision';
        $this->metaData->title       = 'Light Vision | AI solutions';
        $this->metaData->description = 'Company specializing in AI solutions and applications';
        $this->metaData->ogSitename  = 'Light Vision';

        // For css
        //$this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/fontawesome.min.css", Css::RENDER_PLAIN);
        //$this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/bootstrap-grid.min.css", Css::RENDER_PLAIN);
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/lib.min.css", Css::RENDER_PLAIN);
        $this->metaData->addCSS(MetaData::ASSET_FOLDER . "css/common.min.css", Css::RENDER_PLAIN);

        // For js
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/jquery-3.6.0.min.js");
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/common.js");
        $this->metaData->addJS(MetaData::ASSET_FOLDER . "js/mustache.js");
    }

}
