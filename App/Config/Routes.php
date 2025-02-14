<?php

namespace App\Config;

use App\Helper\StringUtil as StringUtil;

class Routes extends \Core\Config\Routes {
    // This bellow is DON'T need to change

    public static function getRoutes(): array {
        return [
            [
                self::KEY_FROM => '^admin$',
                self::KEY_TO => 'admin/dashboard',
                self::KEY_MODE => self::VALUE_MODE_REDIRECT
            ],
            [
                self::KEY_FROM => '^lvIntelligence\.html',
                self::KEY_TO => 'lvIntelligence/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^irEngine\.html',
                self::KEY_TO => 'irEngine/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^aiparking\.html',
                self::KEY_TO => 'aiParking/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^visionverse\.html',
                self::KEY_TO => 'visionVerse/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^elp\.html',
                self::KEY_TO => 'elp/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^xtalab\.html',
                self::KEY_TO => 'xtalab/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^recruitment\.html',
                self::KEY_TO => 'recruitment/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^contact\.html',
                self::KEY_TO => 'contact/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^pdfSynthetic\.html',
                self::KEY_TO => 'pdfSynthetic/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^policy\.html',
                self::KEY_TO => 'policy/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^termsofuse\.html',
                self::KEY_TO => 'termsOfUse/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
            [
                self::KEY_FROM => '^company\.html',
                self::KEY_TO => 'company/index',
                self::KEY_MODE => self::VALUE_MODE_DEFAULT
            ],
        ];
    }

    public static function getLinkPostCategory(array $data): string {
        $slug = '';
        if (isset($data['title']) && $data['title'] !== ''){
            $slug = '/' . StringUtil::urlEncode($data['title']);
        }

        $id = '';
        if (isset($data['id']) && $data['id'] !== -1){
            $id = '-' . $data['id'];
        }

        $page = '';
        if (isset($data['page']) && $data['page'] !== 1){
            $page = '/trang-' . $data['page'];
        }

        $url = self::getLinkById('post_category', [
                    '{slug}' => $slug,
                    '{id}' => $id,
                    '{page}' => $page,
        ]);
        return $url;
    }

    public static function getLinkPostNew(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('post_new', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getLinkPostSearch($data): string {
        if (!isset($data['keyword'])){
            return '';
        }
        $data['keyword'] = urlencode($data['keyword']);
        $pageStr = '';
        if (isset($data['page']) && $data['page'] !== 1){
            $pageStr = '&p=' . $data['page'];
        }

        $url = self::getLinkById('post_search', [
            '{page}' => $pageStr,
            '{keyword}' => $data['keyword'],
        ]);
        return $url;
    }

    public static function getLinkPostTrending(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('post_trending', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getLinkPostTags(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('post_tags', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getLinkPostTag(array $data): string {
        $slug = StringUtil::urlEncode($data['title']);
        $page = '';
        if (isset($data['page']) && $data['page'] !== 1){
            $page = '/trang-' . $data['page'];
        }
        $url = self::getLinkById('post_tag', [
            '{slug}' => $slug,
            '{id}' => $data['id'],
            '{page}' => $page,
        ]);
        return $url;
    }

    public static function getLinkPostContent(array $data): string {
        $slug = StringUtil::urlEncode($data['title']);
        $url = self::getLinkById('post_content', [
            '{slug}' => $slug,
            '{id}' => $data['id']
        ]);
        return $url;
    }

    public static function getLinkPostReport(int $idPost){
        $url = self::getLinkById('post_report', [
            '{idPost}' => $idPost
        ]);
        return $url;
    }

    public static function getLinkPostAuthor(array $data){
        if (!isset($data['name'], $data['id'])){
            return '';
        }
        $slug = StringUtil::urlEncode($data['name']);
        $page = '';
        if (isset($data['page']) && $data['page'] !== 1){
            $page = '/trang-' . $data['page'];
        }
        $url = self::getLinkById('post_author', [
            '{slug}' => $slug,
            '{id}' => $data['id'],
            '{page}' => $page,
        ]);
        return $url;
    }
    public static function getLinkPage(array $data){
        if (!isset($data['title'], $data['id'])){
            return '';
        }
        $slug = StringUtil::urlEncode($data['title']);

        $url = self::getLinkById('page', [
            '{slug}' => $slug,
            '{id}' => $data['id'],
        ]);
        return $url;
    }

    public static function getLinkShopCategory(array $data): string {
        $slug = '';
        if (isset($data['title']) && $data['title'] !== ''){
            $slug = '/' . StringUtil::urlEncode($data['title']);
        }

        $id = '';
        if (isset($data['id']) && $data['id'] !== -1){
            $id = '-' . $data['id'];
        }

        $page = '';
        if (isset($data['page']) && $data['page'] !== 1){
            $page = '/trang-' . $data['page'];
        }

        $url = self::getLinkById('shop_category', [
            '{slug}' => $slug,
            '{id}' => $id,
            '{page}' => $page,
        ]);
        return $url;
    }

    public static function getLinkShopProduct(array $data): string {
        $slug = StringUtil::urlEncode($data['title']);
        $url = self::getLinkById('shop_product', [
            '{slug}' => $slug,
            '{id}' => $data['id']
        ]);
        return $url;
    }

    public static function getLinkShopNewProducts(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('shop_new_products', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getLinkShopDiscountProducts(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('shop_discount_products', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getLinkShopSellingProducts(int $page): string {
        $pageStr = '';
        if ($page !== 1){
            $pageStr = '/trang-' . $page;
        }

        $url = self::getLinkById('shop_selling_products', [
            '{page}' => $pageStr,
        ]);
        return $url;
    }

    public static function getDefaulController(): string {
        return 'Home';
    }

    public static function getDefaulAction(): string {
        return 'index';
    }

    public static function getCustom404(): string {
        return 'Errors/notfound';
    }
    
    // For internal use ONLY

    private static function getLinks(): array {
        return [
            'post_category' => 'post-category{slug}{id}{page}.html',
            'post_tags' => 'post-tags{page}.html',
            'post_tag' => 'post-tag/{slug}-{id}{page}.html',
            'post_content' => 'post-content/{slug}-{id}.html',
            'post_new' => 'bai-viet-moi{page}.html',
            'post_trending' => 'bai-viet-noi-bat{page}.html',
            'post_report' => 'post-report/{idPost}.html',
            'post_author' => 'post-author/{slug}-{id}{page}.html',
            'post_search' => 'post/search?q={keyword}{page}',
            'page' => 'page/{slug}-{id}.html',
            'shop_category' => 'shop/category{slug}{id}{page}.html',
            'shop_product' => 'shop/san-pham/{slug}-{id}.html',
            'shop_new_products' => 'shop/san-pham-moi{page}.html',
            'shop_discount_products' => 'shop/khuyen-mai{page}.html',
            'shop_selling_products' => 'shop/san-pham-ban-chay{page}.html',
        ];
    }

    private static function getLinkById(string $id, array $replaces) {
        return str_replace(array_keys($replaces), array_values($replaces), self::getLinks()[$id]);
    }

}
