<?php

namespace App\Base;

use App\Base\View\MetaData as MetaData;
use App\Helper\LangUtil;
use App\Helper\Logger;
use App\Helper\SessionUtil;

/**
 * Customize the view for this website.
 *
 */
abstract class View extends \Core\View {

    public Logger $logger;
    /**
     * Base infomation for pages of web
     * @var View\MetaData metaData as base infomation for pages of web, such as: title, description...
     */
    protected MetaData $metaData;

    /**
     * Template helper
     * @var \App\Helper\TemplateUtil Template helper to render the html content with binding data from php
     */
    protected \App\Helper\TemplateUtil $templateHelper;

    /**
     * Information of logged in user
     * @var array Contain information of logged in user, such as:
     * - id
     * - username
     * - name
     * - role
     * - gender
     * - avatar_verysmall
     * - is_admin
     * ...
     * Note: it is NOT contain sensitive information such as: password
     */
    public array $userInfo = [];

    /**
     * @var string Current language code user selected
     * Ex: vn, en...
     * default en
     */
    public string $lang = 'en';

    public function __construct() {
        parent::__construct();
        LangUtil::$lang = 'en';
        $sessionUtil = new SessionUtil();
        if ($sessionUtil->has('lang')){
            LangUtil::$lang = $sessionUtil->get('lang');
        }
        $this->templateHelper = new \App\Helper\TemplateUtil();
        $this->metaData       = new MetaData();
    }
}
