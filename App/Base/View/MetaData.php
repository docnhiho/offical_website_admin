<?php

namespace App\Base\View;

use App\Model\ParamModel as ParamModel;

class MetaData {

    /**
     * Main title of website
     * @var string Main title of website, it will be used as:  
     * - Display as tab title in browser.  
     * - Consider showing as site title in search engines (google, ping...)
     */
    public string $title = '';

    /**
     * Key words of page
     * @var string Key words of page, that belongs with content of website. Each key word seperated by comma. It will be used as: 
     * - Specify the desired keyword to enter in the search engine so that the website will appear.
     */
    public string $keyWord = '';

    /**
     * Short description of the main content of the page
     * @var string Short description of the main content of the page. It will be used as: 
     * - Consider showing as short description in search engines (google, ping...)
     */
    public string $description   = '';
    
    /**
     * Define the author of a page
     * @var string Define the author of a page. Refers to the organization or individual that owns / is responsible for the website content.
     */
    public string $author        = '';
    
    /**
     * Specify for open graph the name of website
     * @var string Specify for open graph the name of website. It is the same in pages in website.
     */
    public string $ogSitename    = '';
    
    /**
     * Specify for open graph the title of page on website
     * @var string Specify for open graph the title of page on website. It should be diff in seperate pages.
     */
    public string $ogTitle       = '';
    
    /**
     * Specify for open graph the short description of page on website
     * @var string Specify for open graph the short description of page on website. It should be diff in seperate pages.
     */
    public string $ogDescription = '';
    
    /**
     * Specify for open graph the avatar of page on website
     * @var string Specify for open graph the avatar of page on website. It should be diff in seperate pages.
     */
    public string $ogImage       = '';
    
    
    public string $dcSource      = '';
    public string $dcCreator     = '';
    
    /**
     * Short and main slogend about website.
     * @var string Short and main slogend about website.
     */
    public string $slogend       = '';
    
    /**
     * Main domain name of website
     * @var string Main domain name of website
     */
    public string $domainName    = '';
    
    /**
     * Full url of page on website
     * @var string Full url of page on website
     */
    public string $url           = '';
    
    /**
     * Base url of website.
     * @var string Base url of website. Used as a prefix to locate relative resources of the website
     */
    public string $baseurl       = '';
    
    /**
     * Canoncial url of two or more pages that have the same content.
     * @var string Canoncial url of two or more pages that have the same content.
     */
    public string $canocialUrl   = '';
    
    /**
     * Specify the expected behavior of search engine when visit this page. 
     * @var string Specify the expected behavior of search engine when visit this page. It may contain:  
     * - index: index, no-index
     * - follow: follow, no-follow
     */
    public string $robots        = '';
    
    /**
     * List of javascript resource
     * @var array List of javascript resource
     */
    public array $js            = [];
    
    /**
     * Additional javascript code
     * @var string Additional javascript code
     */
    public string $jsCustom      = '';
    
    /**
     * List of css resource
     * @var array List of css resource
     */
    public array $css           = [];
    
    /**
     * Additional css code
     * @var string Additional css code
     */
    public string $cssCustom     = '';
    private string $assetVersion = ''; // TODO consider to remove it

    const ASSET_FOLDER = 'assets/';

    public function __construct() {
        $this->baseurl      = \App\Helper\UrlUtil::getBaseUrl();
        $this->url          = \App\Helper\UrlUtil::getFullUrl();
        $this->assetVersion = \App\Config\Common::getAssetVersion();

        $paramModel       = new ParamModel();
        $this->domainName = $paramModel->getValueByName('website.domain');

        $this->canocialUrl = $this->url;

        return $this;
    }

    public function addCSS(string $file = '', string $renderType = Css::RENDER_FILE): bool {

        if (empty($file)) {
            return false;
        }

        if (!file_exists($file) && strpos($file, 'http') === false) {
            return false;
        }
        if (!empty($this->assetVersion) && $renderType == Css::RENDER_FILE) {
            $file = $file . '?v=' . $this->assetVersion;
        }
        $css             = new Css();
        $css->file       = $file;
        $css->renderType = $renderType;
        array_push($this->css, $css);

        return true;
    }

    public function addJS(string $file = '', string $pos = Js::POS_BODY_END, string $renderType = Js::RENDER_FILE, bool $async = false, bool $defer = false): bool {

        if (empty($file)) {
            return false;
        }

        if (!file_exists($file) && strpos($file, 'http') === false) {
            return false;
        }
        if (empty($pos)) {
            $pos = Js::POS_BODY_END;
        }
        if (empty($renderType)) {
            $renderType = Js::RENDER_FILE;
        }
        if (!empty($this->assetVersion) && $renderType == Js::RENDER_FILE) {
            $file = $file . '?v=' . $this->assetVersion;
        }
        $js             = new Js();
        $js->file       = $file;
        $js->pos        = $pos;
        $js->renderType = $renderType;
        $js->async      = $async;
        $js->defer      = $defer;
        array_push($this->js, $js);

        return true;
    }

}
