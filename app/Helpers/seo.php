<?php

if (!function_exists('setSeoMeta')) {
    function setSeoMeta($title, $description = null) {
        if (class_exists(\Artesaos\SEOTools\Facades\SEOTools::class)) {
            \Artesaos\SEOTools\Facades\SEOTools::setTitle($title);
            if ($description) {
                \Artesaos\SEOTools\Facades\SEOTools::setDescription(strip_tags(substr($description, 0, 160)));
            }
        }
    }
}
