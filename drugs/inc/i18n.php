<?php
declare(strict_types=1);

const LANGS = ['en' => 'English', 'zh' => '中文'];

/** Page language: ?lang= wins (remembered in a cookie), then the cookie, then Accept-Language. */
function lang(): string
{
    static $l = null;
    if ($l !== null) return $l;
    $q = $_GET['lang'] ?? null;
    if (is_string($q) && isset(LANGS[$q])) {
        if (PHP_SAPI !== 'cli' && !headers_sent()) {
            $path = rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/'), '/') . '/';
            setcookie('drugs_lang', $q, ['expires' => time() + 31536000, 'path' => $path, 'samesite' => 'Lax']);
        }
        return $l = $q;
    }
    $c = $_COOKIE['drugs_lang'] ?? null;
    if (is_string($c) && isset(LANGS[$c])) return $l = $c;
    return $l = str_starts_with(strtolower((string)($_SERVER['HTTP_ACCEPT_LANGUAGE'] ?? '')), 'zh') ? 'zh' : 'en';
}

function is_zh(): bool { return lang() === 'zh'; }

/** Interface string: English in, current language out. */
function t(string $s): string
{
    static $dict = null;
    if (!is_zh()) return $s;
    $dict ??= require __DIR__ . '/zh.php';
    return $dict[$s] ?? $s;
}

/** Shared record term (drug name, class, company, target, status), from data/zh/terms.json. */
function term(string $section, ?string $s): ?string
{
    static $terms = null;
    if ($s === null || !is_zh()) return $s;
    $terms ??= json_decode((string)@file_get_contents(DRUG_DATA . '/zh/terms.json'), true) ?: [];
    return $terms[$section][$s] ?? $s;
}

/** The same page in the other language. */
function lang_url(string $l): string
{
    return '?' . http_build_query(array_merge(array_filter($_GET, 'is_string'), ['lang' => $l]));
}

/** A record as shown to the reader: the Chinese overlay (data/zh/<slug>.json) laid over the English. */
function localized(array $d): array
{
    if (!is_zh()) return $d;
    $z = json_decode((string)@file_get_contents(DRUG_DATA . '/zh/' . $d['slug'] . '.json'), true) ?: [];
    foreach (['route_note', 'tagline', 'summary', 'mechanism', 'uses', 'facts', 'brands'] as $k) {
        if (!empty($z[$k])) $d[$k] = $z[$k];
    }
    foreach (['pk', 'safety', 'discovery'] as $k) {
        foreach ($z[$k] ?? [] as $f => $v) if (!empty($v) && !empty($d[$k][$f])) $d[$k][$f] = $v;
    }
    foreach ($d['history'] ?? [] as $i => $e) $d['history'][$i] = array_merge($e, $z['history'][$i] ?? []);
    foreach (['drug_class', 'originator', 'owner', 'rx_status'] as $k) $d[$k] = term($k, $d[$k] ?? null);
    $d['targets'] = array_map(fn($x) => term('targets', $x), $d['targets'] ?? []);
    $d['name_en'] = $d['name'];
    $d['name'] = term('name', $d['name']);
    return $d;
}
