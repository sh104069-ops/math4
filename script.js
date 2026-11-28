/* 垂直・平行と四角形 たんけんラボ  (index.html / style.css / script.js) */
'use strict';
const DATA = {"points": [{"no": 1, "sec": 1, "title": "「{垂直|すいちょく}」は「たて」のことではない", "ng": "「たての{線|せん}だから{垂直|すいちょく}」「{十字|じゅうじ}の{形|かたち}だけが{垂直|すいちょく}」と{思|おも}ってしまう。", "ok": "2{本|ほん}の{直線|ちょくせん}が[[{直角|ちょっかく}に{交|まじ}わる]]とき、その2{本|ほん}は{垂直|すいちょく}。ななめでも、Tの{字|じ}の{形|かたち}でも{垂直|すいちょく}になる。", "tip": "「㋐は㋑に{垂直|すいちょく}」と、かならず2{本|ほん}の{直線|ちょくせん}を{言|い}おう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 178\" width=\"360\" height=\"178\"><rect width=\"360\" height=\"178\" fill=\"#fff\"/><line x1=\"23.6\" y1=\"86.0\" x2=\"96.4\" y2=\"44.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"81.0\" y1=\"101.4\" x2=\"39.0\" y2=\"28.6\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"69.5,59.5 64.0,50.0 54.5,55.5\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"60.0\" y=\"140.0\" font-size=\"22\" fill=\"#17914a\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">○</text><text x=\"47.0\" y=\"165.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"60.0\" y=\"152.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text><line x1=\"135.0\" y1=\"100.0\" x2=\"225.0\" y2=\"100.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"180.0\" y1=\"100.0\" x2=\"180.0\" y2=\"25.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"191.0,100.0 191.0,89.0 180.0,89.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"180.0\" y=\"140.0\" font-size=\"22\" fill=\"#17914a\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">○</text><text x=\"167.0\" y=\"165.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"180.0\" y=\"152.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text><line x1=\"278.0\" y1=\"25.0\" x2=\"278.0\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"322.0\" y1=\"25.0\" x2=\"322.0\" y2=\"105.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"300.0\" y=\"140.0\" font-size=\"22\" fill=\"#d63b3b\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">✕</text><text x=\"261.0\" y=\"165.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"274.0\" y=\"152.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text><text x=\"287.0\" y=\"165.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ではない</text></svg>", "exp": "e1"}, {"no": 2, "sec": 1, "title": "はなれていても、のばして{直角|ちょっかく}なら{垂直|すいちょく}", "ng": "「くっついていないから{垂直|すいちょく}ではない」と{思|おも}ってしまう。", "ok": "{直線|ちょくせん}を[[のばすと{直角|ちょっかく}に{交|まじ}わる]]なら、2{本|ほん}は{垂直|すいちょく}。", "tip": "{点線|てんせん}で{直線|ちょくせん}をのばして、{三角|さんかく}じょうぎの{直角|ちょっかく}を{当|あ}ててみよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 175\" width=\"320\" height=\"175\"><rect width=\"320\" height=\"175\" fill=\"#fff\"/><line x1=\"30.0\" y1=\"120.0\" x2=\"175.0\" y2=\"120.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250.0\" y1=\"25.0\" x2=\"250.0\" y2=\"85.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"12.0\" y=\"126.0\" font-size=\"17\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"242.0\" y=\"20.0\" font-size=\"17\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"250.0\" y1=\"85.0\" x2=\"250.0\" y2=\"120.0\" stroke=\"#888\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,6\"/><line x1=\"175.0\" y1=\"120.0\" x2=\"285.0\" y2=\"120.0\" stroke=\"#888\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,6\"/><polyline points=\"239.0,120.0 239.0,109.0 250.0,109.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"131.0\" y=\"160.0\" font-size=\"14\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">のばすと</text><text x=\"187.0\" y=\"160.0\" font-size=\"14\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">直角</text><text class=\"srt\" x=\"201.0\" y=\"146.3\" font-size=\"7.0\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ちょっかく</text><text x=\"215.0\" y=\"160.0\" font-size=\"14\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">！</text></svg>", "exp": "e1"}, {"no": 3, "sec": 1, "title": "「{直角|ちょっかく}」と「{垂直|すいちょく}」のちがい", "ng": "「㋐の{直線|ちょくせん}は{垂直|すいちょく}です」と、1{本|ほん}だけで{言|い}ってしまう。", "ok": "[[{直角|ちょっかく}]]は{角|かく}の{大|おお}きさ(90°)の{名前|なまえ}。[[{垂直|すいちょく}]]は2{本|ほん}の{直線|ちょくせん}の{交|まじ}わり{方|かた}の{名前|なまえ}。", "tip": "「{交|まじ}わってできる{角|かく}が{直角|ちょっかく}だから、㋐と㋑は{垂直|すいちょく}」と{言|い}えるかな。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" width=\"360\" height=\"180\"><rect width=\"360\" height=\"180\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"115.0\" x2=\"170.0\" y2=\"115.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"90.0\" y1=\"30.0\" x2=\"90.0\" y2=\"170.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"106.0,115.0 106.0,99.0 90.0,99.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2.5\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"98.0\" y=\"92.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">90°</text><text x=\"8.0\" y=\"110.0\" font-size=\"15\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"96.0\" y=\"40.0\" font-size=\"15\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><text x=\"182.0\" y=\"75.0\" font-size=\"17\" fill=\"#d63b3b\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">直角</text><text class=\"srt\" x=\"199.0\" y=\"58.3\" font-size=\"8.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ちょっかく</text><text x=\"182.0\" y=\"98.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">＝</text><text x=\"195.0\" y=\"98.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">角</text><text class=\"srt\" x=\"201.5\" y=\"85.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">かく</text><text x=\"208.0\" y=\"98.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">の</text><text x=\"221.0\" y=\"98.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">大</text><text class=\"srt\" x=\"227.5\" y=\"85.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">おお</text><text x=\"234.0\" y=\"98.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">きさ</text><text x=\"182.0\" y=\"140.0\" font-size=\"17\" fill=\"#1f6fd1\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"199.0\" y=\"123.3\" font-size=\"8.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text><text x=\"182.0\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">＝2</text><text x=\"202.5\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">本</text><text class=\"srt\" x=\"209.0\" y=\"150.3\" font-size=\"6.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ほん</text><text x=\"215.5\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">の</text><text x=\"228.5\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">交</text><text class=\"srt\" x=\"235.0\" y=\"150.3\" font-size=\"6.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">まじ</text><text x=\"241.5\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">わり</text><text x=\"267.5\" y=\"163.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">方</text><text class=\"srt\" x=\"274.0\" y=\"150.3\" font-size=\"6.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">かた</text></svg>", "exp": "e1"}, {"no": 4, "sec": 2, "title": "{平行|へいこう}な{線|せん}は、{長|なが}さや{場所|ばしょ}がそろっていなくてよい", "ng": "「{長|なが}さがちがうから{平行|へいこう}ではない」「はばが{同|おな}じなら、{曲|ま}がった{線|せん}も{平行|へいこう}」と{思|おも}ってしまう。", "ok": "1{本|ほん}の{直線|ちょくせん}に{垂直|すいちょく}な2{本|ほん}の{直線|ちょくせん}は{平行|へいこう}。[[どこまでのばしても{交|まじ}わらない]]。{曲|ま}がった{線|せん}は{平行|へいこう}とはいわない。", "tip": "2{本|ほん}とも、1{本|ほん}の{直線|ちょくせん}に{垂直|すいちょく}になっているか、{三角|さんかく}じょうぎで{調|しら}べよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 182\" width=\"360\" height=\"182\"><rect width=\"360\" height=\"182\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"70.0\" x2=\"151.6\" y2=\"22.1\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"70.0\" y1=\"118.0\" x2=\"145.2\" y2=\"90.6\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"85.0\" y=\"150.0\" font-size=\"22\" fill=\"#17914a\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">○</text><text x=\"72.0\" y=\"172.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">平行</text><text class=\"srt\" x=\"85.0\" y=\"159.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">へいこう</text><path d=\"M313.5,118.4 A45,45 0 0 0 226.5,118.4\" stroke=\"#222\" fill=\"none\" stroke-width=\"3\"/><path d=\"M342.4,110.6 A75,75 0 0 0 197.6,110.6\" stroke=\"#222\" fill=\"none\" stroke-width=\"3\"/><text x=\"270.0\" y=\"150.0\" font-size=\"22\" fill=\"#d63b3b\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">✕</text><text x=\"218.0\" y=\"172.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">平行</text><text class=\"srt\" x=\"231.0\" y=\"159.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">へいこう</text><text x=\"244.0\" y=\"172.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">とはいわない</text></svg>", "exp": "e1"}, {"no": 5, "sec": 2, "title": "はばは「{垂直|すいちょく}な{線|せん}」の{長|なが}さではかる", "ng": "ななめに{線|せん}をひいて、はばをはかってしまう。", "ok": "{平行|へいこう}な{直線|ちょくせん}のはばは、[[{垂直|すいちょく}な{直線|ちょくせん}の{長|なが}さ]]。どこではかっても{等|ひと}しい。", "tip": "はかる{線|せん}に、{直角|ちょっかく}の{印|しるし}がつくか{見|み}よう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 175\" width=\"360\" height=\"175\"><rect width=\"360\" height=\"175\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"40.0\" x2=\"340.0\" y2=\"40.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"125.0\" x2=\"340.0\" y2=\"125.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"5.0\" y=\"46.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"5.0\" y=\"131.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"60.0\" y1=\"40.0\" x2=\"115.0\" y2=\"125.0\" stroke=\"#d63b3b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"7,5\"/><line x1=\"180.0\" y1=\"40.0\" x2=\"180.0\" y2=\"125.0\" stroke=\"#1f6fd1\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><polyline points=\"191.0,40.0 191.0,51.0 180.0,51.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polyline points=\"191.0,125.0 191.0,114.0 180.0,114.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"70.0\" y=\"162.0\" font-size=\"22\" fill=\"#d63b3b\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">✕</text><text x=\"88.0\" y=\"162.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ななめ</text><text x=\"180.0\" y=\"162.0\" font-size=\"22\" fill=\"#17914a\" font-weight=\"bold\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">○</text><text x=\"198.0\" y=\"162.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"211.0\" y=\"149.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text><text x=\"224.0\" y=\"162.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">な</text><text x=\"237.0\" y=\"162.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">線</text><text class=\"srt\" x=\"243.5\" y=\"149.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">せん</text></svg>", "exp": "e1"}, {"no": 6, "sec": 2, "title": "{平行|へいこう}な{直線|ちょくせん}は、ほかの{直線|ちょくせん}と{等|ひと}しい{角度|かくど}で{交|まじ}わる", "ng": "「70°と110°で、{数|かず}がちがうから{平行|へいこう}ではない」と{決|き}めてしまう。", "ok": "[[{同|おな}じ{場所|ばしょ}の{角|かく}]]どうしをくらべる。{一直線|いっちょくせん}は180°なので、110°のとなりの{角|かく}は 180°－110°＝70°。だから㋐と㋑は{平行|へいこう}。", "tip": "{等|ひと}しい{角|かく}に、{同|おな}じ{色|いろ}をぬってみよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 208\" width=\"360\" height=\"208\"><rect width=\"360\" height=\"208\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"50.0\" x2=\"340.0\" y2=\"50.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"340.0\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"4.0\" y=\"56.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"4.0\" y=\"136.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"135.4\" y1=\"170.0\" x2=\"193.7\" y2=\"10.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M201.1,50.0 A22,22 0 0 0 186.6,29.3\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"205.1\" y=\"42.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">70°</text><path d=\"M157.5,109.3 A22,22 0 0 0 128.0,130.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"84.0\" y=\"120.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">110°</text><path d=\"M180.0,130.0 A30,30 0 0 0 160.3,101.8\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\"/><text x=\"180.0\" y=\"120.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">70°</text><text x=\"63.3\" y=\"196.0\" font-size=\"13\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">110°のとなりは 180°－110°＝70°</text></svg>", "exp": "e6"}, {"no": 7, "sec": 3, "title": "{方眼|ほうがん}のななめの{線|せん}は「{進|すす}み{方|かた}」を{数|かぞ}える", "ng": "{目|め}で{見|み}たかんじで{線|せん}をひく。{垂直|すいちょく}な{線|せん}を、{数字|すうじ}を{入|い}れかえただけの「{右|みぎ}1・{上|うえ}3」でひいてしまう。", "ok": "{平行|へいこう}な{線|せん}は[[{同|おな}じ{進|すす}み{方|かた}]](㋐が{右|みぎ}3・{上|うえ}1なら、{右|みぎ}3・{上|うえ}1)。{垂直|すいちょく}な{線|せん}は[[{進|すす}み{方|かた}を90°回す]](㋐が{右|みぎ}3・{上|うえ}1なら、{左|ひだり}1・{上|うえ}3)。", "tip": "ひいたら、{三角|さんかく}じょうぎで{確|たし}かめよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 352 220\" width=\"352\" height=\"220\"><rect width=\"352\" height=\"220\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"22.0\" x2=\"20.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"44.0\" y1=\"22.0\" x2=\"44.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"68.0\" y1=\"22.0\" x2=\"68.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"92.0\" y1=\"22.0\" x2=\"92.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"116.0\" y1=\"22.0\" x2=\"116.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"140.0\" y1=\"22.0\" x2=\"140.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"164.0\" y1=\"22.0\" x2=\"164.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"188.0\" y1=\"22.0\" x2=\"188.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"212.0\" y1=\"22.0\" x2=\"212.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"236.0\" y1=\"22.0\" x2=\"236.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"260.0\" y1=\"22.0\" x2=\"260.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"284.0\" y1=\"22.0\" x2=\"284.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"308.0\" y1=\"22.0\" x2=\"308.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"332.0\" y1=\"22.0\" x2=\"332.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"22.0\" x2=\"332.0\" y2=\"22.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"46.0\" x2=\"332.0\" y2=\"46.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"70.0\" x2=\"332.0\" y2=\"70.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"94.0\" x2=\"332.0\" y2=\"94.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"118.0\" x2=\"332.0\" y2=\"118.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"142.0\" x2=\"332.0\" y2=\"142.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"166.0\" x2=\"332.0\" y2=\"166.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"190.0\" x2=\"332.0\" y2=\"190.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"118.0\" x2=\"164.0\" y2=\"70.0\" stroke=\"#222\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"190.0\" x2=\"164.0\" y2=\"142.0\" stroke=\"#1f6fd1\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"284.0\" y1=\"190.0\" x2=\"236.0\" y2=\"46.0\" stroke=\"#d63b3b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"118.0\" x2=\"92.0\" y2=\"118.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><line x1=\"92.0\" y1=\"118.0\" x2=\"92.0\" y2=\"94.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><text x=\"47.3\" y=\"134.0\" font-size=\"11\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">右</text><text class=\"srt\" x=\"52.8\" y=\"123.2\" font-size=\"5.5\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">みぎ</text><text x=\"58.3\" y=\"134.0\" font-size=\"11\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">3</text><text x=\"96.0\" y=\"111.0\" font-size=\"11\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">上</text><text class=\"srt\" x=\"101.5\" y=\"100.2\" font-size=\"5.5\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">うえ</text><text x=\"107.0\" y=\"111.0\" font-size=\"11\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">1</text><line x1=\"284.0\" y1=\"190.0\" x2=\"260.0\" y2=\"190.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><line x1=\"260.0\" y1=\"190.0\" x2=\"260.0\" y2=\"118.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><text x=\"238.6\" y=\"154.0\" font-size=\"11\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">上</text><text class=\"srt\" x=\"244.1\" y=\"143.2\" font-size=\"5.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">うえ</text><text x=\"249.6\" y=\"154.0\" font-size=\"11\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">3</text><text x=\"263.3\" y=\"206.0\" font-size=\"11\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">左</text><text class=\"srt\" x=\"268.8\" y=\"195.2\" font-size=\"5.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひだり</text><text x=\"274.3\" y=\"206.0\" font-size=\"11\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">1</text><text x=\"18.0\" y=\"110.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"168.0\" y=\"146.0\" font-size=\"12\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">平行</text><text class=\"srt\" x=\"180.0\" y=\"134.2\" font-size=\"6.0\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">へいこう</text><text x=\"242.0\" y=\"56.0\" font-size=\"12\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">垂直</text><text class=\"srt\" x=\"254.0\" y=\"44.2\" font-size=\"6.0\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すいちょく</text></svg>", "exp": "e3"}, {"no": 8, "sec": 3, "title": "{三角|さんかく}じょうぎは「おさえる{方|ほう}」と「{動|うご}かす{方|ほう}」を{決|き}める", "ng": "2まいとも{動|うご}いて{線|せん}がずれる。{点|てん}を{通|とお}らない{線|せん}をひいてしまう。", "ok": "1まいを[[しっかりおさえて]]、もう1まいを[[すべらせる]]。どの{辺|へん}を{直線|ちょくせん}に{合|あ}わせるかを、{先|さき}に{決|き}めておく。", "tip": "ひいたあと、{垂直|すいちょく}・{平行|へいこう}になっているか、{点|てん}を{通|とお}っているかを{確|たし}かめよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 190\" width=\"360\" height=\"190\"><rect width=\"360\" height=\"190\" fill=\"#fff\"/><defs><marker id=\"ah\" markerUnits=\"userSpaceOnUse\" markerWidth=\"14\" markerHeight=\"14\" refX=\"7\" refY=\"7\" orient=\"auto\"><path d=\"M0,0 L14,7 L0,14 z\" fill=\"#d63b3b\"/></marker></defs><line x1=\"15.0\" y1=\"150.0\" x2=\"345.0\" y2=\"150.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"0.0\" y=\"156.0\" font-size=\"13\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><polygon points=\"100.0,8.0 100.0,178.0 40.0,178.0\" stroke=\"#666\" fill=\"#d9d9d9\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"0.9\"/><text x=\"48.0\" y=\"120.0\" font-size=\"12\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">おさえる</text><polygon points=\"100.0,150.0 215.0,150.0 100.0,88.0\" stroke=\"#1f6fd1\" fill=\"#cfe3fa\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"0.85\"/><polygon points=\"100.0,75.0 215.0,75.0 100.0,13.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\" stroke-dasharray=\"5,4\"/><line x1=\"100.0\" y1=\"75.0\" x2=\"330.0\" y2=\"75.0\" stroke=\"#1f6fd1\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"8,5\"/><path d=\"M118,118 L118,70\" stroke=\"#d63b3b\" stroke-width=\"3\" marker-end=\"url(#ah)\"/><text x=\"122.0\" y=\"120.0\" font-size=\"12\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">すべらせる</text><circle cx=\"260.0\" cy=\"75.0\" r=\"4.5\" fill=\"#222\"/><text x=\"256.0\" y=\"66.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">A</text></svg>", "exp": "e2"}, {"no": 9, "sec": 4, "title": "{四角形|しかくけい}の{名前|なまえ}は「{平行|へいこう}な{辺|へん}の{組|くみ}」で{決|き}める", "ng": "「かたむいているから{台形|だいけい}ではない」「ななめだから{正方形|せいほうけい}ではない」と、{見|み}た{目|め}で{決|き}めてしまう。", "ok": "{向|む}かい{合|あ}った{辺|へん}が1{組|くみ}{平行|へいこう}なら[[{台形|だいけい}]]、2{組|くみ}{平行|へいこう}なら[[{平行四辺形|へいこうしへんけい}]]。{向|む}きを{変|か}えても{名前|なまえ}は{変|か}わらない。", "tip": "{見|み}た{目|め}ではなく、{辺|へん}や{角|かく}の{印|しるし}({同|おな}じ{長|なが}さ・{同|おな}じ{大|おお}きさ・{直角|ちょっかく})を{見|み}て{決|き}めよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 192\" width=\"360\" height=\"192\"><rect width=\"360\" height=\"192\" fill=\"#fff\"/><polygon points=\"40.0,150.0 152.6,85.0 87.9,53.0 23.0,90.5\" stroke=\"#1f6fd1\" fill=\"#eef5fd\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"85.0\" y=\"182.0\" font-size=\"15\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">台形</text><text class=\"srt\" x=\"100.0\" y=\"167.3\" font-size=\"7.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">だいけい</text><polygon points=\"268.0,34.0 326.0,92.0 268.0,150.0 210.0,92.0\" stroke=\"#1f6fd1\" fill=\"#eef5fd\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"301.9\" y1=\"58.1\" x2=\"292.1\" y2=\"67.9\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"301.9\" y1=\"125.9\" x2=\"292.1\" y2=\"116.1\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"234.1\" y1=\"125.9\" x2=\"243.9\" y2=\"116.1\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"234.1\" y1=\"58.1\" x2=\"243.9\" y2=\"67.9\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"275.1,142.9 268.0,135.9 260.9,142.9\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"245.5\" y=\"182.0\" font-size=\"15\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">正方形</text><text class=\"srt\" x=\"268.0\" y=\"167.3\" font-size=\"7.5\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">せいほうけい</text></svg>", "exp": "e4"}, {"no": 10, "sec": 4, "title": "{長方形|ちょうほうけい}や{正方形|せいほうけい}も{平行四辺形|へいこうしへんけい}のなかま", "ng": "「{長方形|ちょうほうけい}は{長方形|ちょうほうけい}。{平行四辺形|へいこうしへんけい}ではない」と{思|おも}ってしまう。", "ok": "{長方形|ちょうほうけい}も{正方形|せいほうけい}も、{向|む}かい{合|あ}った2{組|くみ}の{辺|へん}が{平行|へいこう}なので[[{平行四辺形|へいこうしへんけい}のなかま]]。{正方形|せいほうけい}は4つの{辺|へん}の{長|なが}さが{等|ひと}しいので、[[ひし{形|がた}のなかま]]でもある。", "tip": "「〜だから、〜のなかまといえる」と、わけを{言|い}ってみよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 220\" width=\"360\" height=\"220\"><rect width=\"360\" height=\"220\" fill=\"#fff\"/><ellipse cx=\"180\" cy=\"112\" rx=\"172\" ry=\"98\" fill=\"#fff6dc\" stroke=\"#d9a400\" stroke-width=\"2.5\"/><ellipse cx=\"140\" cy=\"128\" rx=\"88\" ry=\"58\" fill=\"#cfe3fa\" fill-opacity=\"0.75\" stroke=\"#1f6fd1\" stroke-width=\"2.5\"/><ellipse cx=\"220\" cy=\"128\" rx=\"88\" ry=\"58\" fill=\"#f9d3d3\" fill-opacity=\"0.6\" stroke=\"#d63b3b\" stroke-width=\"2.5\"/><text x=\"140.0\" y=\"46.0\" font-size=\"16\" fill=\"#8a6a00\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">平行四辺形</text><text class=\"srt\" x=\"180.0\" y=\"30.3\" font-size=\"8.0\" fill=\"#8a6a00\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">へいこうしへんけい</text><text x=\"71.0\" y=\"134.0\" font-size=\"14\" fill=\"#1f6fd1\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">長方形</text><text class=\"srt\" x=\"92.0\" y=\"120.3\" font-size=\"7.0\" fill=\"#1f6fd1\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ちょうほうけい</text><text x=\"249.0\" y=\"134.0\" font-size=\"14\" fill=\"#d63b3b\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひし</text><text x=\"277.0\" y=\"134.0\" font-size=\"14\" fill=\"#d63b3b\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">形</text><text class=\"srt\" x=\"284.0\" y=\"120.3\" font-size=\"7.0\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">がた</text><text x=\"160.5\" y=\"134.0\" font-size=\"13\" fill=\"#5a2a8a\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">正方形</text><text class=\"srt\" x=\"180.0\" y=\"121.3\" font-size=\"6.5\" fill=\"#5a2a8a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">せいほうけい</text></svg>", "exp": "e4"}, {"no": 11, "sec": 4, "title": "{対角線|たいかくせん}の{特|とく}ちょうは「いつでも」かで{考|かんが}える", "ng": "1つの{図|ず}だけを{見|み}て、「{台形|だいけい}の{対角線|たいかくせん}は{長|なが}さが{等|ひと}しい」と{決|き}めてしまう。", "ok": "{形|かたち}や{大|おお}きさを{変|か}えても[[いつでも]]あてはまるときだけ○。あてはまらない{図|ず}が1つでもかけたら✕。", "tip": "{同|おな}じなかまの{四角形|しかくけい}を、{形|かたち}を{変|か}えて3つかいて{調|しら}べよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" width=\"360\" height=\"180\"><rect width=\"360\" height=\"180\" fill=\"#fff\"/><polygon points=\"25.0,140.0 155.0,140.0 120.0,60.0 60.0,60.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polygon points=\"200.0,140.0 345.0,140.0 342.0,60.0 265.0,60.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"25.0\" y1=\"140.0\" x2=\"120.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"155.0\" y1=\"140.0\" x2=\"60.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"200.0\" y1=\"140.0\" x2=\"342.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"345.0\" y1=\"140.0\" x2=\"265.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><text x=\"51.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">長</text><text class=\"srt\" x=\"57.5\" y=\"155.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">なが</text><text x=\"64.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">さが</text><text x=\"90.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">等</text><text class=\"srt\" x=\"96.5\" y=\"155.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひと</text><text x=\"103.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">しい</text><text x=\"239.5\" y=\"168.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">等</text><text class=\"srt\" x=\"246.0\" y=\"155.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひと</text><text x=\"252.5\" y=\"168.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">しくない</text><text x=\"138.0\" y=\"24.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">どちらも</text><text x=\"194.0\" y=\"24.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">台形</text><text class=\"srt\" x=\"208.0\" y=\"10.3\" font-size=\"7.0\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">だいけい</text></svg>", "exp": "e5"}, {"no": 12, "sec": 4, "title": "{答|こた}えは1つとはかぎらない", "ng": "3つの{点|てん}A・B・Cを、いつも{同|おな}じ{順番|じゅんばん}につないで、{平行四辺形|へいこうしへんけい}を1つだけかいて{終|お}わる。", "ok": "どの2つの{点|てん}を{向|む}かい{合|あ}う{頂点|ちょうてん}にするかで、{平行四辺形|へいこうしへんけい}は[[3つ]]かける。", "tip": "4つ{目|め}の{頂点|ちょうてん}の{場所|ばしょ}を、{方眼|ほうがん}の{進|すす}み{方|かた}で{見|み}つけよう。", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 216\" width=\"348\" height=\"216\"><rect width=\"348\" height=\"216\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"20.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"20.0\" x2=\"42.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"20.0\" x2=\"64.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"86.0\" y1=\"20.0\" x2=\"86.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"108.0\" y1=\"20.0\" x2=\"108.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"20.0\" x2=\"130.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"152.0\" y1=\"20.0\" x2=\"152.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"174.0\" y1=\"20.0\" x2=\"174.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"196.0\" y1=\"20.0\" x2=\"196.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"218.0\" y1=\"20.0\" x2=\"218.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"240.0\" y1=\"20.0\" x2=\"240.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"262.0\" y1=\"20.0\" x2=\"262.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"284.0\" y1=\"20.0\" x2=\"284.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"306.0\" y1=\"20.0\" x2=\"306.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"328.0\" y1=\"20.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"328.0\" y2=\"20.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"42.0\" x2=\"328.0\" y2=\"42.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"64.0\" x2=\"328.0\" y2=\"64.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"86.0\" x2=\"328.0\" y2=\"86.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"108.0\" x2=\"328.0\" y2=\"108.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"328.0\" y2=\"130.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"152.0\" x2=\"328.0\" y2=\"152.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"174.0\" x2=\"328.0\" y2=\"174.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"196.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><polygon points=\"130.0,130.0 174.0,42.0 306.0,20.0 262.0,108.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2.5\" stroke-linejoin=\"round\" fill-opacity=\"1\" stroke-dasharray=\"6,4\"/><polygon points=\"174.0,42.0 42.0,64.0 130.0,130.0 262.0,108.0\" stroke=\"#17914a\" fill=\"none\" stroke-width=\"2.5\" stroke-linejoin=\"round\" fill-opacity=\"1\" stroke-dasharray=\"6,4\"/><polygon points=\"174.0,42.0 130.0,130.0 218.0,196.0 262.0,108.0\" stroke=\"#d07a00\" fill=\"none\" stroke-width=\"2.5\" stroke-linejoin=\"round\" fill-opacity=\"1\" stroke-dasharray=\"6,4\"/><circle cx=\"306.0\" cy=\"20.0\" r=\"5\" fill=\"#1f6fd1\"/><text x=\"312.0\" y=\"16.0\" font-size=\"14\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">①</text><circle cx=\"42.0\" cy=\"64.0\" r=\"5\" fill=\"#17914a\"/><text x=\"48.0\" y=\"60.0\" font-size=\"14\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">②</text><circle cx=\"218.0\" cy=\"196.0\" r=\"5\" fill=\"#d07a00\"/><text x=\"224.0\" y=\"192.0\" font-size=\"14\" fill=\"#d07a00\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">③</text><circle cx=\"174.0\" cy=\"42.0\" r=\"5.5\" fill=\"#222\"/><text x=\"180.0\" y=\"37.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">A</text><circle cx=\"130.0\" cy=\"130.0\" r=\"5.5\" fill=\"#222\"/><text x=\"136.0\" y=\"125.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">B</text><circle cx=\"262.0\" cy=\"108.0\" r=\"5.5\" fill=\"#222\"/><text x=\"268.0\" y=\"103.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">C</text></svg>", "exp": "e4"}], "quiz": [{"pt": 1, "type": "choice", "q": "{垂直|すいちょく}では[[ない]]のはどれ？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 375 142\" width=\"375\" height=\"142\"><rect width=\"375\" height=\"142\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"60.0\" x2=\"100.0\" y2=\"60.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"60.0\" y1=\"20.0\" x2=\"60.0\" y2=\"100.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"71.0,60.0 71.0,49.0 60.0,49.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"115.6\" y1=\"84.1\" x2=\"184.4\" y2=\"35.9\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"174.1\" y1=\"94.4\" x2=\"125.9\" y2=\"25.6\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"159.0,53.7 152.7,44.7 143.7,51.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"205.0\" y1=\"90.0\" x2=\"285.0\" y2=\"90.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"245.0\" y1=\"90.0\" x2=\"245.0\" y2=\"22.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"256.0,90.0 256.0,79.0 245.0,79.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"315.0\" y1=\"22.0\" x2=\"315.0\" y2=\"98.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"350.0\" y1=\"22.0\" x2=\"350.0\" y2=\"98.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"51.0\" y=\"132.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">あ</text><text x=\"141.0\" y=\"132.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">い</text><text x=\"236.0\" y=\"132.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">う</text><text x=\"323.0\" y=\"132.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">え</text></svg>", "ch": ["あ", "い", "う", "え"], "ans": 3, "fb": ["あは{直角|ちょっかく}に{交|まじ}わっているので{垂直|すいちょく}だよ。", "ななめの{線|せん}でも、{直角|ちょっかく}に{交|まじ}われば{垂直|すいちょく}だよ。", "Tの{字|じ}の{形|かたち}でも、{直角|ちょっかく}に{交|まじ}われば{垂直|すいちょく}だよ。", ""], "ex": "えは2{本|ほん}とも「たて」の{線|せん}で、のばしても{交|まじ}わらない。{垂直|すいちょく}は「たて」のことではなく、2{本|ほん}の{直線|ちょくせん}が{直角|ちょっかく}に{交|まじ}わることだよ。", "id": "q01"}, {"pt": 1, "type": "choice", "q": "㋐と㋑は{直角|ちょっかく}に{交|まじ}わっています。㋐と㋑は{垂直|すいちょく}といえる？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 190\" width=\"360\" height=\"190\"><rect width=\"360\" height=\"190\" fill=\"#fff\"/><line x1=\"116.4\" y1=\"134.7\" x2=\"243.6\" y2=\"55.3\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"219.7\" y1=\"158.6\" x2=\"140.3\" y2=\"31.4\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><polyline points=\"191.0,88.1 184.1,77.1 173.1,84.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"249.6\" y=\"59.3\" font-size=\"16\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"132.3\" y=\"25.4\" font-size=\"16\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text></svg>", "ch": ["いえる", "いえない(ななめだから)"], "ans": 0, "fb": ["", "ななめでも、{直角|ちょっかく}に{交|まじ}わっていれば{垂直|すいちょく}。{垂直|すいちょく}は「たて」という{意味|いみ}ではないよ。"], "ex": "2{本|ほん}の{直線|ちょくせん}が{直角|ちょっかく}に{交|まじ}わっていれば、{向|む}きに{関係|かんけい}なく{垂直|すいちょく}。", "id": "q02"}, {"pt": 2, "type": "choice", "q": "㋐と㋑は、{垂直|すいちょく}といえる？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 320 175\" width=\"320\" height=\"175\"><rect width=\"320\" height=\"175\" fill=\"#fff\"/><line x1=\"30.0\" y1=\"120.0\" x2=\"175.0\" y2=\"120.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"250.0\" y1=\"25.0\" x2=\"250.0\" y2=\"85.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"12.0\" y=\"126.0\" font-size=\"17\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"242.0\" y=\"20.0\" font-size=\"17\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text></svg>", "ch": ["いえる", "いえない"], "ans": 0, "fb": ["", "くっついていなくても、のばすと{直角|ちょっかく}に{交|まじ}わるなら{垂直|すいちょく}だよ。"], "ex": "はなれていても、のばすと{直角|ちょっかく}に{交|まじ}わるので、㋐と㋑は{垂直|すいちょく}。", "id": "q03"}, {"pt": 2, "type": "choice", "q": "2{本|ほん}の{直線|ちょくせん}をのばしたとき、{垂直|すいちょく}になるのはどっち？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 190\" width=\"390\" height=\"190\"><rect width=\"390\" height=\"190\" fill=\"#fff\"/><line x1=\"15.0\" y1=\"15.0\" x2=\"15.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"43.0\" y1=\"15.0\" x2=\"43.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"71.0\" y1=\"15.0\" x2=\"71.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"99.0\" y1=\"15.0\" x2=\"99.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"127.0\" y1=\"15.0\" x2=\"127.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"155.0\" y1=\"15.0\" x2=\"155.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"183.0\" y1=\"15.0\" x2=\"183.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"15.0\" x2=\"183.0\" y2=\"15.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"43.0\" x2=\"183.0\" y2=\"43.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"71.0\" x2=\"183.0\" y2=\"71.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"99.0\" x2=\"183.0\" y2=\"99.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"127.0\" x2=\"183.0\" y2=\"127.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"155.0\" x2=\"183.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"15.0\" x2=\"210.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"238.0\" y1=\"15.0\" x2=\"238.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"266.0\" y1=\"15.0\" x2=\"266.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"294.0\" y1=\"15.0\" x2=\"294.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"322.0\" y1=\"15.0\" x2=\"322.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"350.0\" y1=\"15.0\" x2=\"350.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"378.0\" y1=\"15.0\" x2=\"378.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"15.0\" x2=\"378.0\" y2=\"15.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"43.0\" x2=\"378.0\" y2=\"43.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"71.0\" x2=\"378.0\" y2=\"71.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"99.0\" x2=\"378.0\" y2=\"99.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"127.0\" x2=\"378.0\" y2=\"127.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"155.0\" x2=\"378.0\" y2=\"155.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"15.0\" y1=\"127.0\" x2=\"99.0\" y2=\"127.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"155.0\" y1=\"99.0\" x2=\"155.0\" y2=\"15.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"210.0\" y1=\"127.0\" x2=\"294.0\" y2=\"127.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"322.0\" y1=\"99.0\" x2=\"350.0\" y2=\"15.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"90.0\" y=\"180.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">あ</text><text x=\"285.0\" y=\"180.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">い</text></svg>", "ch": ["あ", "い"], "ans": 0, "fb": ["", "いは、のばすと{交|まじ}わるけれど{直角|ちょっかく}にはならないよ。{方眼|ほうがん}のたての{線|せん}とくらべてみよう。"], "ex": "あは{横|よこ}の{線|せん}とたての{線|せん}なので、のばすと{直角|ちょっかく}に{交|まじ}わる。だから{垂直|すいちょく}。", "id": "q04"}, {"pt": 3, "type": "choice", "q": "{正|ただ}しい{言|い}い{方|かた}はどれ？", "fig": "", "ch": ["「㋐の{直線|ちょくせん}は{垂直|すいちょく}です。」", "「㋐と㋑が{交|まじ}わってできる{角|かく}は{直角|ちょっかく}だから、㋐は㋑に{垂直|すいちょく}です。」", "「㋐と㋑は{直角|ちょっかく}です。」"], "ans": 1, "fb": ["{垂直|すいちょく}は2{本|ほん}の{直線|ちょくせん}の{関係|かんけい}。1{本|ほん}だけでは{言|い}えないよ。", "", "{直角|ちょっかく}は{角|かく}の{大|おお}きさの{名前|なまえ}。2{本|ほん}の{直線|ちょくせん}の{交|まじ}わり{方|かた}は「{垂直|すいちょく}」というよ。"], "ex": "{直角|ちょっかく}は{角|かく}の{大|おお}きさ(90°)、{垂直|すいちょく}は2{本|ほん}の{直線|ちょくせん}の{交|まじ}わり{方|かた}。", "id": "q05"}, {"pt": 3, "type": "choice", "q": "「{垂直|すいちょく}」は、{何|なに}を{表|あらわ}すことばかな？", "fig": "", "ch": ["{角|かく}の{大|おお}きさ", "2{本|ほん}の{直線|ちょくせん}の{交|まじ}わり{方|かた}", "{線|せん}の{長|なが}さ"], "ans": 1, "fb": ["{角|かく}の{大|おお}きさを{表|あらわ}すのは「{直角|ちょっかく}」や「90°」だよ。", "", "{長|なが}さとは{関係|かんけい}ないよ。"], "ex": "「{垂直|すいちょく}」は2{本|ほん}の{直線|ちょくせん}の{交|まじ}わり{方|かた}を{表|あらわ}すことば。「{直角|ちょっかく}」は{角|かく}の{大|おお}きさを{表|あらわ}すことば。", "id": "q06"}, {"pt": 4, "type": "choice", "q": "{平行|へいこう}になっているのはどれ？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 160\" width=\"370\" height=\"160\"><rect width=\"370\" height=\"160\" fill=\"#fff\"/><line x1=\"15.0\" y1=\"75.0\" x2=\"110.1\" y2=\"44.1\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"45.0\" y1=\"115.0\" x2=\"106.8\" y2=\"94.9\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140.0\" y1=\"40.0\" x2=\"225.0\" y2=\"25.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"140.0\" y1=\"110.0\" x2=\"225.0\" y2=\"75.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M337.9,103.0 A35,35 0 0 0 272.1,103.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\"/><path d=\"M361.4,94.5 A60,60 0 0 0 248.6,94.5\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\"/><text x=\"56.0\" y=\"150.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">あ</text><text x=\"173.0\" y=\"150.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">い</text><text x=\"296.0\" y=\"150.0\" font-size=\"18\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">う</text></svg>", "ch": ["あ", "い", "う"], "ans": 0, "fb": ["", "いは、のばすと{交|まじ}わるよ。{右|みぎ}にいくほど{間|あいだ}がせまくなっている。", "{曲|ま}がった{線|せん}は、はばが{同|おな}じでも{平行|へいこう}とはいわないよ。"], "ex": "あは{長|なが}さも{場所|ばしょ}もちがうけれど、のばしても{交|まじ}わらないので{平行|へいこう}。", "id": "q07"}, {"pt": 4, "type": "choice", "q": "{平行|へいこう}な2{本|ほん}の{直線|ちょくせん}を、どこまでものばすとどうなる？", "fig": "", "ch": ["どこかで{交|まじ}わる", "どこまでのばしても{交|まじ}わらない", "{長|なが}さが{同|おな}じになる"], "ans": 1, "fb": ["{平行|へいこう}な{直線|ちょくせん}は、はばがどこも{等|ひと}しいので{交|まじ}わらないよ。", "", "{平行|へいこう}かどうかは、{長|なが}さとは{関係|かんけい}ないよ。"], "ex": "{平行|へいこう}な{直線|ちょくせん}は、どこまでのばしても{交|まじ}わらない。", "id": "q08"}, {"pt": 5, "type": "choice", "q": "㋐と㋑のはばを、{正|ただ}しくはかっているのはどれ？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 175\" width=\"360\" height=\"175\"><rect width=\"360\" height=\"175\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"40.0\" x2=\"340.0\" y2=\"40.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"125.0\" x2=\"340.0\" y2=\"125.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"5.0\" y=\"46.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"5.0\" y=\"131.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"60.0\" y1=\"40.0\" x2=\"115.0\" y2=\"125.0\" stroke=\"#d63b3b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"7,5\"/><line x1=\"220.0\" y1=\"40.0\" x2=\"290.0\" y2=\"125.0\" stroke=\"#d63b3b\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"7,5\"/><line x1=\"180.0\" y1=\"40.0\" x2=\"180.0\" y2=\"125.0\" stroke=\"#1f6fd1\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><polyline points=\"191.0,40.0 191.0,51.0 180.0,51.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polyline points=\"191.0,125.0 191.0,114.0 180.0,114.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><text x=\"98.0\" y=\"95.0\" font-size=\"16\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">あ</text><text x=\"160.0\" y=\"90.0\" font-size=\"16\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">い</text><text x=\"265.0\" y=\"95.0\" font-size=\"16\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">う</text></svg>", "ch": ["あ", "い", "う"], "ans": 1, "fb": ["あはななめにはかっているので、はばより{長|なが}くなるよ。", "", "うはななめにはかっているので、はばより{長|なが}くなるよ。"], "ex": "はばは、{平行|へいこう}な{直線|ちょくせん}に{垂直|すいちょく}な{線|せん}の{長|なが}さ。{直角|ちょっかく}の{印|しるし}があるいが{正|ただ}しい。", "id": "q09"}, {"pt": 5, "type": "choice", "q": "{平行|へいこう}な{直線|ちょくせん}のはばは、はかる{場所|ばしょ}によってちがう？", "fig": "", "ch": ["どこではかっても{等|ひと}しい", "はしに{行|い}くほど{広|ひろ}くなる", "はかる{場所|ばしょ}によってちがう"], "ans": 0, "fb": ["", "{平行|へいこう}な{直線|ちょくせん}のはばは、どこも{等|ひと}しいよ。", "{垂直|すいちょく}な{線|せん}ではかれば、どこも{等|ひと}しくなるよ。"], "ex": "{平行|へいこう}な{直線|ちょくせん}のはばは、どこではかっても{等|ひと}しい。", "id": "q10"}, {"pt": 6, "type": "choice", "q": "㋐と㋑は{平行|へいこう}といえる？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 178\" width=\"360\" height=\"178\"><rect width=\"360\" height=\"178\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"50.0\" x2=\"340.0\" y2=\"50.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"340.0\" y2=\"130.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"4.0\" y=\"56.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"4.0\" y=\"136.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"135.4\" y1=\"170.0\" x2=\"193.7\" y2=\"10.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M201.1,50.0 A22,22 0 0 0 186.6,29.3\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"205.1\" y=\"42.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">70°</text><path d=\"M157.5,109.3 A22,22 0 0 0 128.0,130.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"84.0\" y=\"120.0\" font-size=\"13\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">110°</text></svg>", "ch": ["{平行|へいこう}といえる", "{平行|へいこう}とはいえない"], "ans": 0, "fb": ["", "70°と110°は{場所|ばしょ}のちがう{角|かく}。110°のとなりの{角|かく}は180°－110°＝70°だよ。"], "ex": "110°のとなりの{角|かく}は 180°－110°＝70°。{同|おな}じ{場所|ばしょ}の{角|かく}がどちらも70°なので、㋐と㋑は{平行|へいこう}。", "id": "q11"}, {"pt": 6, "type": "num", "q": "㋐と㋑は{平行|へいこう}です。あの{角度|かくど}は{何度|なんど}？({分度器|ぶんどき}を{使|つか}わずに{考|かんが}えよう)", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 205\" width=\"370\" height=\"205\"><rect width=\"370\" height=\"205\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"55.0\" x2=\"360.0\" y2=\"55.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"155.0\" x2=\"360.0\" y2=\"155.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"2.0\" y=\"61.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"2.0\" y=\"161.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋑</text><line x1=\"151.3\" y1=\"195.0\" x2=\"235.3\" y2=\"15.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M192.0,155.0 A22,22 0 0 0 179.3,135.1\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"196.0\" y=\"147.0\" font-size=\"14\" fill=\"#1f6fd1\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">65°</text><path d=\"M225.9,35.1 A22,22 0 0 0 194.6,55.0\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2.5\"/><text x=\"168.6\" y=\"45.0\" font-size=\"17\" fill=\"#d63b3b\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">あ</text></svg>", "ans": 115, "unit": "°", "fbnum": {"65": "65°は{下|した}の{角|かく}と{同|おな}じ{場所|ばしょ}ではないよ。あは65°のとなりの{角|かく}。", "25": "{直角|ちょっかく}(90°)ではなく、{一直線|いっちょくせん}(180°)から{考|かんが}えよう。"}, "ex": "{平行|へいこう}な{直線|ちょくせん}は、ほかの{直線|ちょくせん}と{等|ひと}しい{角度|かくど}で{交|まじ}わる。㋐でも{右上|みぎうえ}の{角|かく}は65°。あはそのとなりなので 180°－65°＝115°。", "id": "q12"}, {"pt": 7, "type": "choice", "q": "㋐に[[{垂直|すいちょく}]]な{直線|ちょくせん}の{進|すす}み{方|かた}はどれ？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 248 150\" width=\"248\" height=\"150\"><rect width=\"248\" height=\"150\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"20.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"20.0\" x2=\"46.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"72.0\" y1=\"20.0\" x2=\"72.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"98.0\" y1=\"20.0\" x2=\"98.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"124.0\" y1=\"20.0\" x2=\"124.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"150.0\" y1=\"20.0\" x2=\"150.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"176.0\" y1=\"20.0\" x2=\"176.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"202.0\" y1=\"20.0\" x2=\"202.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"228.0\" y1=\"20.0\" x2=\"228.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"228.0\" y2=\"20.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"46.0\" x2=\"228.0\" y2=\"46.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"72.0\" x2=\"228.0\" y2=\"72.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"98.0\" x2=\"228.0\" y2=\"98.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"124.0\" x2=\"228.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"98.0\" x2=\"202.0\" y2=\"46.0\" stroke=\"#222\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"98.0\" x2=\"124.0\" y2=\"98.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><line x1=\"124.0\" y1=\"98.0\" x2=\"124.0\" y2=\"72.0\" stroke=\"#888\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4,3\"/><text x=\"75.5\" y=\"114.0\" font-size=\"12\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">右</text><text class=\"srt\" x=\"81.5\" y=\"102.2\" font-size=\"6.0\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">みぎ</text><text x=\"87.5\" y=\"114.0\" font-size=\"12\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">3</text><text x=\"128.0\" y=\"90.0\" font-size=\"12\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">上</text><text class=\"srt\" x=\"134.0\" y=\"78.2\" font-size=\"6.0\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">うえ</text><text x=\"140.0\" y=\"90.0\" font-size=\"12\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">1</text><text x=\"28.0\" y=\"94.0\" font-size=\"15\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text></svg>", "ch": ["{右|みぎ}3・{上|うえ}1", "{右|みぎ}1・{上|うえ}3", "{左|ひだり}1・{上|うえ}3"], "ans": 2, "fb": ["{右|みぎ}3・{上|うえ}1は㋐と{同|おな}じ{進|すす}み{方|かた}なので{平行|へいこう}になるよ。", "{数字|すうじ}を{入|い}れかえただけでは{垂直|すいちょく}にならないよ。{進|すす}み{方|かた}を90°{回|まわ}そう。", ""], "ex": "{垂直|すいちょく}は{進|すす}み{方|かた}を90°{回|まわ}して「{左|ひだり}1・{上|うえ}3」。", "id": "q13"}, {"pt": 7, "type": "choice", "q": "㋐に[[{平行|へいこう}]]な{直線|ちょくせん}はどれ？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 216\" width=\"348\" height=\"216\"><rect width=\"348\" height=\"216\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"20.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"20.0\" x2=\"42.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"20.0\" x2=\"64.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"86.0\" y1=\"20.0\" x2=\"86.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"108.0\" y1=\"20.0\" x2=\"108.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"20.0\" x2=\"130.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"152.0\" y1=\"20.0\" x2=\"152.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"174.0\" y1=\"20.0\" x2=\"174.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"196.0\" y1=\"20.0\" x2=\"196.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"218.0\" y1=\"20.0\" x2=\"218.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"240.0\" y1=\"20.0\" x2=\"240.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"262.0\" y1=\"20.0\" x2=\"262.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"284.0\" y1=\"20.0\" x2=\"284.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"306.0\" y1=\"20.0\" x2=\"306.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"328.0\" y1=\"20.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"328.0\" y2=\"20.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"42.0\" x2=\"328.0\" y2=\"42.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"64.0\" x2=\"328.0\" y2=\"64.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"86.0\" x2=\"328.0\" y2=\"86.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"108.0\" x2=\"328.0\" y2=\"108.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"328.0\" y2=\"130.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"152.0\" x2=\"328.0\" y2=\"152.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"174.0\" x2=\"328.0\" y2=\"174.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"196.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"86.0\" x2=\"152.0\" y2=\"42.0\" stroke=\"#222\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"174.0\" x2=\"152.0\" y2=\"130.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"174.0\" y1=\"196.0\" x2=\"306.0\" y2=\"108.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"240.0\" y1=\"86.0\" x2=\"218.0\" y2=\"20.0\" stroke=\"#1f6fd1\" stroke-width=\"3\" stroke-linecap=\"round\"/><text x=\"24.0\" y=\"104.0\" font-size=\"15\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">㋐</text><text x=\"24.0\" y=\"192.0\" font-size=\"15\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">い</text><text x=\"178.0\" y=\"214.0\" font-size=\"15\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">う</text><text x=\"244.0\" y=\"104.0\" font-size=\"15\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">え</text></svg>", "ch": ["い", "う", "え"], "ans": 0, "fb": ["", "うは「{右|みぎ}3・{上|うえ}2」。㋐の「{右|みぎ}3・{上|うえ}1」とはちがうよ。", "えは「{左|ひだり}1・{上|うえ}3」で、㋐に{垂直|すいちょく}だよ。"], "ex": "㋐は「{右|みぎ}3・{上|うえ}1」。いも「{右|みぎ}3・{上|うえ}1」なので{平行|へいこう}。", "id": "q14"}, {"pt": 7, "type": "gridline", "q": "{点|てん}Pを{通|とお}り、㋐に[[{平行|へいこう}]]な{直線|ちょくせん}をひこう。2つの{点|てん}をタップしてね。", "grid": [10, 7], "seg": [[1, 1], [4, 2]], "P": [3, 4], "mode": "para", "ex": "㋐は「{右|みぎ}3・{上|うえ}1」。{点|てん}Pから{同|おな}じ{進|すす}み{方|かた}で{進|すす}めば{平行|へいこう}になる。", "id": "q15"}, {"pt": 7, "type": "gridline", "q": "{点|てん}Pを{通|とお}り、㋐に[[{垂直|すいちょく}]]な{直線|ちょくせん}をひこう。2つの{点|てん}をタップしてね。", "grid": [10, 7], "seg": [[1, 2], [4, 4]], "P": [7, 1], "mode": "perp", "ex": "㋐は「{右|みぎ}3・{上|うえ}2」。90°{回|まわ}すと「{左|ひだり}2・{上|うえ}3」。{点|てん}Pからこの{進|すす}み{方|かた}で{進|すす}めば{垂直|すいちょく}になる。", "id": "q16"}, {"pt": 8, "type": "choice", "q": "2まいの{三角|さんかく}じょうぎで{線|せん}をひくとき、{大切|たいせつ}なことは？", "fig": "", "ch": ["2まいとも{動|うご}かす", "1まいをしっかりおさえて、もう1まいをすべらせる", "おさえなくてよい"], "ans": 1, "fb": ["2まいとも{動|うご}くと、{線|せん}がずれてしまうよ。", "", "おさえないと、{三角|さんかく}じょうぎがずれてしまうよ。"], "ex": "1まいはしっかりおさえて、もう1まいをすべらせよう。", "id": "q17"}, {"pt": 8, "type": "choice", "q": "{垂直|すいちょく}な{直線|ちょくせん}をひくとき、{三角|さんかく}じょうぎのどこを{使|つか}う？", "fig": "", "ch": ["{直角|ちょっかく}の{部分|ぶぶん}", "いちばん{長|なが}い{辺|へん}だけ", "どこでもよい"], "ans": 0, "fb": ["", "{垂直|すいちょく}は{直角|ちょっかく}に{交|まじ}わること。{三角|さんかく}じょうぎの{直角|ちょっかく}の{部分|ぶぶん}を{使|つか}うよ。", "{直角|ちょっかく}の{部分|ぶぶん}を{使|つか}わないと、{垂直|すいちょく}にならないよ。"], "ex": "{三角|さんかく}じょうぎの{直角|ちょっかく}の{部分|ぶぶん}を{使|つか}うと、{垂直|すいちょく}な{直線|ちょくせん}がひける。", "id": "q18"}, {"pt": 9, "type": "choice", "q": "この{四角形|しかくけい}の{名前|なまえ}は？({方眼|ほうがん}の{進|すす}み{方|かた}で{調|しら}べよう)", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 300 222\" width=\"300\" height=\"222\"><rect width=\"300\" height=\"222\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"20.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"46.0\" y1=\"20.0\" x2=\"46.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"72.0\" y1=\"20.0\" x2=\"72.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"98.0\" y1=\"20.0\" x2=\"98.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"124.0\" y1=\"20.0\" x2=\"124.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"150.0\" y1=\"20.0\" x2=\"150.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"176.0\" y1=\"20.0\" x2=\"176.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"202.0\" y1=\"20.0\" x2=\"202.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"228.0\" y1=\"20.0\" x2=\"228.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"254.0\" y1=\"20.0\" x2=\"254.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"280.0\" y1=\"20.0\" x2=\"280.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"280.0\" y2=\"20.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"46.0\" x2=\"280.0\" y2=\"46.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"72.0\" x2=\"280.0\" y2=\"72.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"98.0\" x2=\"280.0\" y2=\"98.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"124.0\" x2=\"280.0\" y2=\"124.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"150.0\" x2=\"280.0\" y2=\"150.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"176.0\" x2=\"280.0\" y2=\"176.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"202.0\" x2=\"280.0\" y2=\"202.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><polygon points=\"46.0,176.0 254.0,72.0 150.0,46.0 46.0,98.0\" stroke=\"#1f6fd1\" fill=\"#eef5fd\" stroke-width=\"3.5\" stroke-linejoin=\"round\" fill-opacity=\"1\"/></svg>", "ch": ["{台形|だいけい}", "{平行四辺形|へいこうしへんけい}", "{名前|なまえ}はない"], "ans": 0, "fb": ["", "{平行|へいこう}な{辺|へん}は1{組|くみ}だけ。2{組|くみ}{平行|へいこう}なら{平行四辺形|へいこうしへんけい}だよ。", "かたむいていても、{平行|へいこう}な{辺|へん}が1{組|くみ}あれば{台形|だいけい}だよ。"], "ex": "{下|した}の{辺|へん}と{上|うえ}の{辺|へん}は、どちらも「{右|みぎ}2・{上|うえ}1」で{平行|へいこう}。{平行|へいこう}な{辺|へん}が1{組|くみ}なので{台形|だいけい}。", "id": "q19"}, {"pt": 9, "type": "choice", "q": "4つの{辺|へん}の{長|なが}さが{等|ひと}しく、4つの{角|かく}が{直角|ちょっかく}です。この{四角形|しかくけい}の{名前|なまえ}は？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 190\" width=\"360\" height=\"190\"><rect width=\"360\" height=\"190\" fill=\"#fff\"/><polygon points=\"180.0,30.0 250.0,100.0 180.0,170.0 110.0,100.0\" stroke=\"#1f6fd1\" fill=\"#eef5fd\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"219.9\" y1=\"60.1\" x2=\"210.1\" y2=\"69.9\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"219.9\" y1=\"139.9\" x2=\"210.1\" y2=\"130.1\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"140.1\" y1=\"139.9\" x2=\"149.9\" y2=\"130.1\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"140.1\" y1=\"60.1\" x2=\"149.9\" y2=\"69.9\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"187.1,37.1 180.0,44.1 172.9,37.1\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polyline points=\"242.9,107.1 235.9,100.0 242.9,92.9\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polyline points=\"172.9,162.9 180.0,155.9 187.1,162.9\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polyline points=\"117.1,92.9 124.1,100.0 117.1,107.1\" stroke=\"#d63b3b\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/></svg>", "ch": ["{正方形|せいほうけい}", "{台形|だいけい}", "{名前|なまえ}はない"], "ans": 0, "fb": ["", "{平行|へいこう}な{辺|へん}が2{組|くみ}あるので{台形|だいけい}ではないよ。", "かたむけて{置|お}いても、{名前|なまえ}は{変|か}わらないよ。"], "ex": "{向|む}きを{変|か}えても{形|かたち}は{同|おな}じ。4つの{辺|へん}が{等|ひと}しく4つの{角|かく}が{直角|ちょっかく}なので{正方形|せいほうけい}。", "id": "q20"}, {"pt": 10, "type": "choice", "q": "{正方形|せいほうけい}は、ひし{形|がた}のなかまといえる？", "fig": "", "ch": ["いえる", "いえない"], "ans": 0, "fb": ["", "ひし{形|がた}は4つの{辺|へん}の{長|なが}さがすべて{等|ひと}しい{四角形|しかくけい}。{正方形|せいほうけい}もそうなっているよ。"], "ex": "{正方形|せいほうけい}も4つの{辺|へん}の{長|なが}さが{等|ひと}しいので、ひし{形|がた}のなかま。", "id": "q21"}, {"pt": 10, "type": "choice", "q": "{長方形|ちょうほうけい}は、{平行四辺形|へいこうしへんけい}のなかまといえる？", "fig": "", "ch": ["いえる", "いえない"], "ans": 0, "fb": ["", "{長方形|ちょうほうけい}は{向|む}かい{合|あ}った2{組|くみ}の{辺|へん}が{平行|へいこう}。{平行四辺形|へいこうしへんけい}と{同|おな}じだよ。"], "ex": "{長方形|ちょうほうけい}は{向|む}かい{合|あ}った2{組|くみ}の{辺|へん}が{平行|へいこう}なので、{平行四辺形|へいこうしへんけい}のなかま。", "id": "q22"}, {"pt": 11, "type": "choice", "q": "{台形|だいけい}の2{本|ほん}の{対角線|たいかくせん}の{長|なが}さは、いつでも{等|ひと}しい？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 180\" width=\"360\" height=\"180\"><rect width=\"360\" height=\"180\" fill=\"#fff\"/><polygon points=\"25.0,140.0 155.0,140.0 120.0,60.0 60.0,60.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><polygon points=\"200.0,140.0 345.0,140.0 342.0,60.0 265.0,60.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"3\" stroke-linejoin=\"round\" fill-opacity=\"1\"/><line x1=\"25.0\" y1=\"140.0\" x2=\"120.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"155.0\" y1=\"140.0\" x2=\"60.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"200.0\" y1=\"140.0\" x2=\"342.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><line x1=\"345.0\" y1=\"140.0\" x2=\"265.0\" y2=\"60.0\" stroke=\"#d63b3b\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-dasharray=\"6,4\"/><text x=\"51.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">長</text><text class=\"srt\" x=\"57.5\" y=\"155.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">なが</text><text x=\"64.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">さが</text><text x=\"90.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">等</text><text class=\"srt\" x=\"96.5\" y=\"155.3\" font-size=\"6.5\" fill=\"#17914a\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひと</text><text x=\"103.0\" y=\"168.0\" font-size=\"13\" fill=\"#17914a\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">しい</text><text x=\"239.5\" y=\"168.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">等</text><text class=\"srt\" x=\"246.0\" y=\"155.3\" font-size=\"6.5\" fill=\"#d63b3b\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">ひと</text><text x=\"252.5\" y=\"168.0\" font-size=\"13\" fill=\"#d63b3b\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">しくない</text><text x=\"138.0\" y=\"24.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">どちらも</text><text x=\"194.0\" y=\"24.0\" font-size=\"14\" fill=\"#222\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">台形</text><text class=\"srt\" x=\"208.0\" y=\"10.3\" font-size=\"7.0\" fill=\"#222\" text-anchor=\"middle\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">だいけい</text></svg>", "ch": ["いつでも{等|ひと}しい", "{等|ひと}しくないこともある"], "ans": 1, "fb": ["{右|みぎ}の{台形|だいけい}のように、{等|ひと}しくないものもあるよ。1つでもあれば「いつでも」とはいえない。", ""], "ex": "{等|ひと}しくない{台形|だいけい}もあるので、「いつでも」ではない。", "id": "q23"}, {"pt": 11, "type": "choice", "q": "2{本|ほん}の{対角線|たいかくせん}が、{長|なが}さがちがい、{真|ま}ん{中|なか}で{垂直|すいちょく}に{交|まじ}わっています。どんな{四角形|しかくけい}？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 175\" width=\"360\" height=\"175\"><rect width=\"360\" height=\"175\" fill=\"#fff\"/><line x1=\"70.0\" y1=\"95.0\" x2=\"290.0\" y2=\"95.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"180.0\" y1=\"35.0\" x2=\"180.0\" y2=\"155.0\" stroke=\"#222\" stroke-width=\"3\" stroke-linecap=\"round\"/><line x1=\"125.0\" y1=\"88.0\" x2=\"125.0\" y2=\"102.0\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"235.0\" y1=\"88.0\" x2=\"235.0\" y2=\"102.0\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.0\" y1=\"62.5\" x2=\"173.0\" y2=\"62.5\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.0\" y1=\"67.5\" x2=\"173.0\" y2=\"67.5\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.0\" y1=\"122.5\" x2=\"173.0\" y2=\"122.5\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"187.0\" y1=\"127.5\" x2=\"173.0\" y2=\"127.5\" stroke=\"#222\" stroke-width=\"2\" stroke-linecap=\"round\"/><polyline points=\"190.0,95.0 190.0,85.0 180.0,85.0\" stroke=\"#1f6fd1\" fill=\"none\" stroke-width=\"2\" stroke-linejoin=\"round\" fill-opacity=\"1\"/></svg>", "ch": ["{正方形|せいほうけい}", "ひし{形|がた}", "{長方形|ちょうほうけい}"], "ans": 1, "fb": ["{正方形|せいほうけい}は2{本|ほん}の{対角線|たいかくせん}の{長|なが}さが{等|ひと}しいよ。", "", "{長方形|ちょうほうけい}の{対角線|たいかくせん}は、{長|なが}さが{等|ひと}しく、{垂直|すいちょく}とはかぎらないよ。"], "ex": "{真|ま}ん{中|なか}で{垂直|すいちょく}に{交|まじ}わり、{長|なが}さがちがうのはひし{形|がた}。{長|なが}さも{等|ひと}しいと{正方形|せいほうけい}。", "id": "q24"}, {"pt": 12, "type": "choice", "q": "3つの{点|てん}A・B・Cを{頂点|ちょうてん}とする{平行四辺形|へいこうしへんけい}は、いくつかける？", "fig": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 348 216\" width=\"348\" height=\"216\"><rect width=\"348\" height=\"216\" fill=\"#fff\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"20.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"42.0\" y1=\"20.0\" x2=\"42.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"64.0\" y1=\"20.0\" x2=\"64.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"86.0\" y1=\"20.0\" x2=\"86.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"108.0\" y1=\"20.0\" x2=\"108.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"130.0\" y1=\"20.0\" x2=\"130.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"152.0\" y1=\"20.0\" x2=\"152.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"174.0\" y1=\"20.0\" x2=\"174.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"196.0\" y1=\"20.0\" x2=\"196.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"218.0\" y1=\"20.0\" x2=\"218.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"240.0\" y1=\"20.0\" x2=\"240.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"262.0\" y1=\"20.0\" x2=\"262.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"284.0\" y1=\"20.0\" x2=\"284.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"306.0\" y1=\"20.0\" x2=\"306.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"328.0\" y1=\"20.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"20.0\" x2=\"328.0\" y2=\"20.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"42.0\" x2=\"328.0\" y2=\"42.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"64.0\" x2=\"328.0\" y2=\"64.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"86.0\" x2=\"328.0\" y2=\"86.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"108.0\" x2=\"328.0\" y2=\"108.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"130.0\" x2=\"328.0\" y2=\"130.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"152.0\" x2=\"328.0\" y2=\"152.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"174.0\" x2=\"328.0\" y2=\"174.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><line x1=\"20.0\" y1=\"196.0\" x2=\"328.0\" y2=\"196.0\" stroke=\"#bcd6f0\" stroke-width=\"1\" stroke-linecap=\"round\"/><circle cx=\"174.0\" cy=\"42.0\" r=\"5.5\" fill=\"#222\"/><text x=\"180.0\" y=\"37.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">A</text><circle cx=\"130.0\" cy=\"130.0\" r=\"5.5\" fill=\"#222\"/><text x=\"136.0\" y=\"125.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">B</text><circle cx=\"262.0\" cy=\"108.0\" r=\"5.5\" fill=\"#222\"/><text x=\"268.0\" y=\"103.0\" font-size=\"16\" fill=\"#222\" font-weight=\"bold\" font-family=\"'UD デジタル 教科書体 NK-R','UD Digi Kyokasho NK-R','Hiragino Maru Gothic ProN','Hiragino Sans','Noto Sans CJK JP',sans-serif\">C</text></svg>", "ch": ["1つ", "2つ", "3つ"], "ans": 2, "fb": ["A・B・Cをこの{順|じゅん}につなぐ{形|かたち}だけではないよ。どの2{点|てん}を{向|む}かい{合|あ}う{頂点|ちょうてん}にするか{考|かんが}えよう。", "もう1つあるよ。どの2{点|てん}を{向|む}かい{合|あ}う{頂点|ちょうてん}にするか、3とおり{考|かんが}えよう。", ""], "ex": "どの2つの{点|てん}を{向|む}かい{合|あ}う{頂点|ちょうてん}にするかで、3とおりかける。", "id": "q25"}, {"pt": 12, "type": "gridpts", "q": "A・B・Cを{頂点|ちょうてん}とする{平行四辺形|へいこうしへんけい}をつくります。4つ{目|め}の{頂点|ちょうてん}になる{点|てん}を、ぜんぶタップしよう。", "grid": [11, 9], "pts": {"A": [4, 7], "B": [3, 3], "C": [7, 4]}, "ans": [[8, 8], [0, 6], [6, 0]], "ex": "{進|すす}み{方|かた}を{使|つか}おう。BからAへの{進|すす}み{方|かた}と{同|おな}じだけCから{進|すす}むなど、3とおりの{頂点|ちょうてん}がある。", "id": "q26"}], "diag": {"cols": ["{台形|だいけい}", "{平行四辺形|へいこうしへんけい}", "ひし{形|がた}", "{長方形|ちょうほうけい}", "{正方形|せいほうけい}"], "rows": [["2{本|ほん}の{対角線|たいかくせん}の{長|なが}さが{等|ひと}しい", [0, 0, 0, 1, 1]], ["2{本|ほん}の{対角線|たいかくせん}が、それぞれの{真|ま}ん{中|なか}の{点|てん}で{交|まじ}わる", [0, 1, 1, 1, 1]], ["2{本|ほん}の{対角線|たいかくせん}が{垂直|すいちょく}", [0, 0, 1, 0, 1]]]}};

/* ================= 共通 ================= */
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const printArea = $('#print');
const SVGNS = 'http://www.w3.org/2000/svg';
const BLUE = '#1f6fd1', RED = '#d63b3b', GREEN = '#17914a', BLACK = '#222', GRIDC = '#bcd6f0', ORANGE = '#e08a00';

function R(s) {
  if (s == null) return '';
  return String(s)
    .replace(/\[\[(.+?)\]\]/g, '<span class="em">$1</span>')
    .replace(/\{([^|}]+)\|([^}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
}
function plain(s) { return String(s).replace(/\[\[|\]\]/g, '').replace(/\{([^|}]+)\|[^}]+\}/g, '$1'); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a || 1; }
function today() { const d = new Date(); return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; }

/* ---------- 記録(この端末のブラウザに保存) ---------- */
const KEY = 'suityoku-heikou-lab-v1';
function loadStore() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
let store = Object.assign({ name: '', ans: {}, missions: {}, e3: 0 }, loadStore());
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) { /* 保存できない環境でも動く */ } }

/* ---------- ふりがな ---------- */
function setRuby(on) {
  document.body.classList.toggle('noruby', !on);
  $('#rubyBtn').textContent = on ? 'ふりがな：あり' : 'ふりがな：なし';
  store.ruby = on; save();
}

/* ---------- SVG座標 ---------- */
function svgPt(svgEl, evt) {
  const p = svgEl.createSVGPoint();
  p.x = evt.clientX; p.y = evt.clientY;
  return p.matrixTransform(svgEl.getScreenCTM().inverse());
}
function L(x1, y1, x2, y2, c = BLACK, w = 3, dash = '') {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}
function T(x, y, s, size = 16, c = BLACK, anchor = 'middle', bold = false) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}"${bold ? ' font-weight="bold"' : ''}>${s}</text>`;
}
function rmark(p, u, v, s = 12, c = RED) {
  const a = [p[0] + u[0] * s, p[1] + u[1] * s], b = [a[0] + v[0] * s, a[1] + v[1] * s], cc = [p[0] + v[0] * s, p[1] + v[1] * s];
  return `<polyline points="${a} ${b} ${cc}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
}
function norm(v) { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
function arcPath(c, r, a1, a2, col, w = 2.5) { // 数学の角度(反時計回り)
  const x1 = c[0] + r * Math.cos(a1 * Math.PI / 180), y1 = c[1] - r * Math.sin(a1 * Math.PI / 180);
  const x2 = c[0] + r * Math.cos(a2 * Math.PI / 180), y2 = c[1] - r * Math.sin(a2 * Math.PI / 180);
  const large = ((a2 - a1) % 360 + 360) % 360 > 180 ? 1 : 0;
  return `<path d="M${x1},${y1} A${r},${r} 0 ${large} 0 ${x2},${y2}" fill="none" stroke="${col}" stroke-width="${w}"/>`;
}

/* ---------- 方眼 ---------- */
function makeGrid(cols, rows, cell, ox = 24, oy = 24) {
  const g = { cols, rows, cell, ox, oy };
  g.P = (x, y) => [ox + x * cell, oy + (rows - y) * cell];
  g.W = ox * 2 + cols * cell; g.H = oy * 2 + rows * cell;
  g.lines = () => {
    let s = '';
    for (let i = 0; i <= cols; i++) s += L(ox + i * cell, oy, ox + i * cell, oy + rows * cell, GRIDC, 1);
    for (let j = 0; j <= rows; j++) s += L(ox, oy + j * cell, ox + cols * cell, oy + j * cell, GRIDC, 1);
    return s;
  };
  g.seg = (a, b, c = BLACK, w = 3.5, dash = '') => { const p = g.P(...a), q = g.P(...b); return L(p[0], p[1], q[0], q[1], c, w, dash); };
  g.near = (pt) => {
    const x = Math.round((pt.x - ox) / cell), y = Math.round(rows - (pt.y - oy) / cell);
    if (x < 0 || y < 0 || x > cols || y > rows) return null;
    return [x, y];
  };
  // 直線を方眼の枠いっぱいまでのばした両はし
  g.fullLine = (a, d) => {
    let tmin = -1e9, tmax = 1e9;
    [[0, cols], [0, rows]].forEach((lim, k) => {
      if (d[k] === 0) return;
      const t1 = (lim[0] - a[k]) / d[k], t2 = (lim[1] - a[k]) / d[k];
      tmin = Math.max(tmin, Math.min(t1, t2)); tmax = Math.min(tmax, Math.max(t1, t2));
    });
    return [[a[0] + d[0] * tmin, a[1] + d[1] * tmin], [a[0] + d[0] * tmax, a[1] + d[1] * tmax]];
  };
  return g;
}
function stepText(d) { // 進み方
  const g = gcd(d[0], d[1]); let x = d[0] / g, y = d[1] / g;
  if (x < 0 || (x === 0 && y < 0)) { x = -x; y = -y; } // 右向き(または上向き)にそろえる
  const parts = [];
  if (x) parts.push(`{右|みぎ}${x}`);
  if (y > 0) parts.push(`{上|うえ}${y}`); else if (y < 0) parts.push(`{下|した}${-y}`);
  return parts.join('・') || '—';
}
function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
function dotp(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }

/* ================= 四角形の判定 ================= */
function classify(P, eps = 1e-6) {
  const S = [0, 1, 2, 3].map(i => sub(P[(i + 1) % 4], P[i]));      // AB, BC, CD, DA
  const len = S.map(v => Math.hypot(v[0], v[1]));
  const res = { P, S, len, ok: true };
  if (len.some(l => l < eps)) { res.ok = false; res.why = '{点|てん}が{重|かさ}なっているよ'; return res; }
  const cr = [0, 1, 2, 3].map(i => cross(S[i], S[(i + 1) % 4]));
  if (cr.some(c => Math.abs(c) < eps * len[0] * len[1] + 1e-9)) { res.ok = false; res.why = '3つの{点|てん}が{一直線|いっちょくせん}にならんでいるよ'; return res; }
  // 辺が交わる(ねじれ)か
  function segX(a, b, c, d) {
    const d1 = cross(sub(b, a), sub(c, a)), d2 = cross(sub(b, a), sub(d, a)), d3 = cross(sub(d, c), sub(a, c)), d4 = cross(sub(d, c), sub(b, c));
    return (d1 * d2 < 0) && (d3 * d4 < 0);
  }
  if (segX(P[0], P[1], P[2], P[3]) || segX(P[1], P[2], P[3], P[0])) { res.ok = false; res.why = '{辺|へん}どうしが{交|まじ}わっているよ'; return res; }
  res.convex = cr.every(c => c > 0) || cr.every(c => c < 0);
  const par = (u, v) => Math.abs(cross(u, v)) <= eps * Math.hypot(...u) * Math.hypot(...v);
  const eq = (a, b) => Math.abs(a - b) <= eps * Math.max(a, b);
  res.par1 = par(S[0], S[2]); res.par2 = par(S[1], S[3]);
  res.pairs = (res.par1 ? 1 : 0) + (res.par2 ? 1 : 0);
  res.right = [0, 1, 2, 3].map(i => Math.abs(dotp(S[(i + 3) % 4], S[i])) <= eps * len[(i + 3) % 4] * len[i]); // 頂点iの角
  res.rightN = res.right.filter(Boolean).length;
  res.allEq = eq(len[0], len[1]) && eq(len[1], len[2]) && eq(len[2], len[3]);
  // 等しい辺のグループ
  const grp = [-1, -1, -1, -1]; let gid = 0;
  for (let i = 0; i < 4; i++) {
    if (grp[i] >= 0) continue;
    const same = [i];
    for (let j = i + 1; j < 4; j++) if (grp[j] < 0 && eq(len[i], len[j])) same.push(j);
    if (same.length > 1) { gid++; same.forEach(k => grp[k] = gid); }
  }
  res.grp = grp;
  // 対角線
  const AC = sub(P[2], P[0]), BD = sub(P[3], P[1]);
  const lAC = Math.hypot(...AC), lBD = Math.hypot(...BD);
  res.diag = {
    eq: eq(lAC, lBD),
    mid: Math.hypot(P[0][0] + P[2][0] - P[1][0] - P[3][0], P[0][1] + P[2][1] - P[1][1] - P[3][1]) <= eps * (lAC + lBD),
    perp: Math.abs(dotp(AC, BD)) <= eps * lAC * lBD,
  };
  let name, kind, nakama = '';
  if (!res.convex) { name = 'へこんだ{四角形|しかくけい}'; kind = 'none'; nakama = 'へこんでいる{四角形|しかくけい}は、4{年|ねん}で{学|まな}ぶ{名前|なまえ}にはあてはまらないよ。'; }
  else if (res.pairs === 2) {
    const r = res.rightN === 4;
    if (r && res.allEq) { name = '{正方形|せいほうけい}'; kind = 'square'; nakama = '{長方形|ちょうほうけい}・ひし{形|がた}・{平行四辺形|へいこうしへんけい}のなかまでもあるよ。'; }
    else if (r) { name = '{長方形|ちょうほうけい}'; kind = 'rect'; nakama = '{平行四辺形|へいこうしへんけい}のなかまでもあるよ。'; }
    else if (res.allEq) { name = 'ひし{形|がた}'; kind = 'rhombus'; nakama = '{平行四辺形|へいこうしへんけい}のなかまでもあるよ。'; }
    else { name = '{平行四辺形|へいこうしへんけい}'; kind = 'para'; }
  } else if (res.pairs === 1) {
    name = '{台形|だいけい}'; kind = 'trap';
    const legs = res.par1 ? [len[1], len[3]] : [len[0], len[2]];
    if (eq(legs[0], legs[1])) nakama = '{平行|へいこう}でない2つの{辺|へん}の{長|なが}さが{等|ひと}しい{台形|だいけい}を「{等脚台形|とうきゃくだいけい}」というよ。';
  } else { name = '{名前|なまえ}のない{四角形|しかくけい}'; kind = 'none'; nakama = '{平行|へいこう}な{辺|へん}がないので、{台形|だいけい}でも{平行四辺形|へいこうしへんけい}でもないよ。'; }
  Object.assign(res, { name, kind, nakama });
  return res;
}

/* ================= 画面切りかえ ================= */
let cleanup = null;
function go(view, arg) {
  if (cleanup) { cleanup(); cleanup = null; }
  printArea.innerHTML = ''; printArea.classList.remove('show');
  window.scrollTo(0, 0);
  ({ home, explore, e1, e2, e3, e4, e5, e6, quizMenu, analysis, pointsView, printView, teacher })[view](arg);
}
function backBar(to = 'explore', label = '体験メニューへ') {
  return `<div class="backbar"><button class="sub" onclick="go('${to}')">◀ ${label}</button></div>`;
}
function missionList(id, items) {
  const m = store.missions[id] || {};
  return `<ul class="missions">${items.map(([k, t]) => `<li class="${m[k] ? 'done' : ''}" data-m="${k}"><span class="ck">${m[k] ? '★' : '☆'}</span>${R(t)}</li>`).join('')}</ul>`;
}
function completeMission(id, key) {
  store.missions[id] = store.missions[id] || {};
  if (store.missions[id][key]) return;
  store.missions[id][key] = true; save();
  const li = document.querySelector(`.missions li[data-m="${key}"]`);
  if (li) { li.classList.add('done', 'pop'); li.querySelector('.ck').textContent = '★'; }
  toast('ミッションクリア！ ★');
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = R(msg);
  document.body.appendChild(t); setTimeout(() => t.remove(), 1700);
}

/* ================= ホーム ================= */
function home() {
  app.innerHTML = `
  <section class="hero">
    <h1>${R('{垂直|すいちょく}・{平行|へいこう}と{四角形|しかくけい}')}<br><small>たんけんラボ</small></h1>
    <label class="namebox">${R('{名前|なまえ}')}：<input id="nm" value="${esc(store.name || '')}" placeholder="なまえを入力" autocomplete="off"></label>
  </section>
  <div class="menu">
    <button class="big b1" onclick="go('explore')"><b>1</b>${R('{体験|たいけん}してみよう')}<small>${R('{動|うご}かして{調|しら}べる')}</small></button>
    <button class="big b2" onclick="go('quizMenu')"><b>2</b>${R('チャレンジ{問題|もんだい}')}<small>${R(DATA.quiz.length + '{問|もん}')}</small></button>
    <button class="big b3" onclick="go('analysis')"><b>3</b>${R('けっかとアドバイス')}<small>${R('{苦手|にがて}なところがわかる')}</small></button>
    <button class="big b4" onclick="go('pointsView')"><b>4</b>${R('まちがえやすいポイント')}<small>12こ</small></button>
    <button class="big b5" onclick="go('printView')"><b>5</b>${R('プリントを{印刷|いんさつ}')}<small>${R('{練習|れんしゅう}・まとめ・けっか')}</small></button>
  </div>
  <p class="center"><button class="link" onclick="go('teacher')">${R('{先生|せんせい}へ（{使|つか}い{方|かた}・{記録|きろく}の{消去|しょうきょ}）')}</button></p>`;
  $('#nm').addEventListener('input', e => { store.name = e.target.value.trim(); save(); });
}

/* ================= 体験メニュー ================= */
const EXPS = [
  ['e1', '{交|まじ}わり{方|かた}たんけん', '2{本|ほん}の{直線|ちょくせん}を{動|うご}かして、{垂直|すいちょく}・{平行|へいこう}をつくろう', 'ポイント1〜5'],
  ['e6', '{平行|へいこう}な{直線|ちょくせん}と{角|かく}', '{直線|ちょくせん}をかたむけて、{角|かく}の{大|おお}きさをくらべよう', 'ポイント6'],
  ['e2', '{三角|さんかく}じょうぎで{線|せん}をひこう', '2まいの{三角|さんかく}じょうぎの{使|つか}い{方|かた}をためそう', 'ポイント8'],
  ['e3', '{方眼|ほうがん}で{線|せん}をひこう', '「{進|すす}み{方|かた}」で{垂直|すいちょく}・{平行|へいこう}な{線|せん}をひこう', 'ポイント7'],
  ['e4', '{四角形|しかくけい}メーカー', '{頂点|ちょうてん}を{動|うご}かして、いろいろな{四角形|しかくけい}をつくろう', 'ポイント9・10・12'],
  ['e5', '{対角線|たいかくせん}から{四角形|しかくけい}', '{対角線|たいかくせん}を{変|か}えると、どんな{四角形|しかくけい}になる？', 'ポイント11'],
];
function missionCount(id) { const m = store.missions[id] || {}; return Object.values(m).filter(Boolean).length; }
const MISSION_TOTAL = { e1: 5, e6: 2, e2: 2, e3: 5, e4: 8, e5: 6 };
function explore() {
  app.innerHTML = `${backBar('home', 'はじめへ')}<h2>${R('{体験|たいけん}してみよう')}</h2>
  <div class="cards">${EXPS.map(([id, t, d, p]) => `
    <button class="ecard" onclick="go('${id}')">
      <span class="etitle">${R(t)}</span><span class="edesc">${R(d)}</span>
      <span class="emeta">${p}　★ ${Math.min(missionCount(id), MISSION_TOTAL[id])} / ${MISSION_TOTAL[id]}</span>
    </button>`).join('')}</div>`;
}

/* ---------- ドラッグ共通 ---------- */
function dragger(svgEl, onDown, onMove, onUp) {
  let active = null;
  const down = e => { const p = svgPt(svgEl, e); const h = onDown(p, e); if (h != null) { active = h; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); } };
  const move = e => { if (active == null) return; onMove(active, svgPt(svgEl, e)); e.preventDefault(); };
  const up = e => { if (active == null) return; const a = active; active = null; onUp && onUp(a); };
  svgEl.addEventListener('pointerdown', down);
  svgEl.addEventListener('pointermove', move);
  svgEl.addEventListener('pointerup', up);
  svgEl.addEventListener('pointercancel', up);
}

/* ================= E1 交わり方たんけん ================= */
function e1() {
  const S = 30, W = 600, H = 420; // 1ます=30px
  let pts = [[3, 3], [10, 3], [8, 1], [12, 6]]; // ㋐a, ㋐b, ㋑a, ㋑b (ます)
  let extend = false;
  app.innerHTML = `${backBar()}<h2>${R('{交|まじ}わり{方|かた}たんけん')}</h2>
  <p class="lead">${R('●をドラッグして、2{本|ほん}の{直線|ちょくせん}を{動|うご}かそう。')}</p>
  <div class="two">
    <div class="stage"><svg id="sv" viewBox="0 0 ${W} ${H}" class="touch"></svg>
      <div class="row"><button class="sub" id="ext">${R('{直線|ちょくせん}をのばす')}</button><button class="sub" id="rst">${R('もとにもどす')}</button></div></div>
    <div class="side"><div class="info" id="info"></div>
      <h3>${R('ミッション')}</h3>${missionList('e1', [
        ['m1', 'ななめの{垂直|すいちょく}をつくろう'], ['m2', 'Tの{字|じ}の{形|かたち}の{垂直|すいちょく}をつくろう'],
        ['m3', 'はなれている{垂直|すいちょく}をつくろう'], ['m4', '{平行|へいこう}をつくろう'], ['m5', '{長|なが}さのちがう{平行|へいこう}をつくろう']])}
    </div></div>`;
  const sv = $('#sv');
  const X = p => [p[0] * S, H - p[1] * S];
  function draw() {
    let s = '';
    for (let x = 0; x <= W / S; x++) for (let y = 0; y <= H / S; y++) s += `<circle cx="${x * S}" cy="${H - y * S}" r="1.6" fill="#a9c4e4"/>`;
    const [a1, b1, a2, b2] = pts;
    const d1 = sub(b1, a1), d2 = sub(b2, a2);
    const c = cross(d1, d2), dp = dotp(d1, d2);
    let info = '', inter = null;
    if (c !== 0) {
      const t = cross(sub(a2, a1), d2) / c, u = cross(sub(a2, a1), d1) / c;
      inter = [a1[0] + d1[0] * t, a1[1] + d1[1] * t];
      const on1 = t >= -1e-9 && t <= 1 + 1e-9, on2 = u >= -1e-9 && u <= 1 + 1e-9;
      if (extend || !on1 || !on2) {
        // のばした線
        const ext = (a, d, tt) => { const lo = Math.min(0, tt), hi = Math.max(1, tt); return L(...X([a[0] + d[0] * lo, a[1] + d[1] * lo]), ...X([a[0] + d[0] * hi, a[1] + d[1] * hi]), '#999', 2.5, '7,6'); };
        if (extend || !on1) s += ext(a1, d1, t);
        if (extend || !on2) s += ext(a2, d2, u);
      }
      const ang = Math.round(Math.acos(Math.abs(dp) / Math.hypot(...d1) / Math.hypot(...d2)) * 180 / Math.PI);
      if (dp === 0) {
        const p = X(inter); const u1 = norm([d1[0], -d1[1]]), u2 = norm([d2[0], -d2[1]]);
        // 交点から線がある側に印
        const sgn1 = (t > 0.5) ? -1 : 1, sgn2 = (u > 0.5) ? -1 : 1;
        s += rmark(p, [u1[0] * sgn1, u1[1] * sgn1], [u2[0] * sgn2, u2[1] * sgn2], 14);
        info = `<div class="big-ok">${R('{垂直|すいちょく}！')}</div><p>${R('2{本|ほん}の{直線|ちょくせん}が{直角|ちょっかく}(90°)に{交|まじ}わっているよ。')}</p>`;
        if (!on1 || !on2) info += `<p class="note">${R('はなれているけれど、のばすと{直角|ちょっかく}に{交|まじ}わるので{垂直|すいちょく}。')}</p>`;
        const slanted = d1[0] !== 0 && d1[1] !== 0;
        if (slanted) completeMissionLater('m1');
        const endOn = (tt) => Math.abs(tt) < 1e-9 || Math.abs(tt - 1) < 1e-9;
        if (on1 && on2 && (endOn(t) !== endOn(u))) completeMissionLater('m2');
        if (!on1 || !on2) completeMissionLater('m3');
      } else {
        info = `<p>${R('{交|まじ}わってできる{角|かく}')}：<b>${ang}°</b> と <b>${180 - ang}°</b></p><p class="note">${R('{直角|ちょっかく}ではないので、{垂直|すいちょく}ではないよ。')}</p>`;
        if (!on1 || !on2) info += `<p class="note">${R('のばすと{交|まじ}わるので、{平行|へいこう}でもないよ。')}</p>`;
      }
      if (inter[0] >= 0 && inter[0] <= W / S && inter[1] >= 0 && inter[1] <= H / S) s += `<circle cx="${X(inter)[0]}" cy="${X(inter)[1]}" r="5" fill="${dp === 0 ? RED : '#999'}"/>`;
    } else {
      const dist = Math.abs(cross(sub(a2, a1), d1)) / Math.hypot(...d1);
      if (dist < 1e-9) info = `<p>${R('2{本|ほん}が{同|おな}じ{直線|ちょくせん}の{上|うえ}にあるよ。はなしてみよう。')}</p>`;
      else {
        // はばの線
        const n = norm([-d1[1], d1[0]]); const side = cross(d1, sub(a2, a1)) > 0 ? 1 : -1;
        const mid = [(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2];
        const q = [mid[0] + n[0] * dist * side, mid[1] + n[1] * dist * side];
        s += L(...X(mid), ...X(q), GREEN, 3, '6,4');
        const un = norm([n[0] * side, -n[1] * side]), ud = norm([d1[0], -d1[1]]);
        s += rmark(X(mid), ud, un, 10, GREEN);
        info = `<div class="big-ok">${R('{平行|へいこう}！')}</div><p>${R('どこまでのばしても{交|まじ}わらないよ。')}</p><p>${R('はば')}：<b>${(Math.round(dist * 10) / 10)}</b> ${R('ます({緑|みどり}の{線|せん})')}</p><p class="note">${R('はばは{垂直|すいちょく}な{線|せん}の{長|なが}さではかるよ。')}</p>`;
        completeMissionLater('m4');
        if (Math.abs(Math.hypot(...d1) - Math.hypot(...d2)) > 1e-9) completeMissionLater('m5');
      }
    }
    s += L(...X(a1), ...X(b1), BLUE, 5) + L(...X(a2), ...X(b2), ORANGE, 5);
    s += T(X(a1)[0] - 18, X(a1)[1] + 6, '㋐', 20, BLUE, 'middle', true) + T(X(a2)[0] - 18, X(a2)[1] + 6, '㋑', 20, ORANGE, 'middle', true);
    pts.forEach((p, i) => { const q = X(p); s += `<circle cx="${q[0]}" cy="${q[1]}" r="13" fill="${i < 2 ? BLUE : ORANGE}" fill-opacity=".35" stroke="${i < 2 ? BLUE : ORANGE}" stroke-width="2"/>`; });
    sv.innerHTML = s;
    $('#info').innerHTML = info + `<p class="small">${R('㋐の{進|すす}み{方|かた}')}：${R(stepText(d1))}　${R('㋑の{進|すす}み{方|かた}')}：${R(stepText(d2))}</p>`;
  }
  let pendingM = [];
  function completeMissionLater(k) { pendingM.push(k); }
  dragger(sv, p => {
    let best = -1, bd = 30;
    pts.forEach((q, i) => { const d = Math.hypot(q[0] * S - p.x, H - q[1] * S - p.y); if (d < bd) { bd = d; best = i; } });
    return best >= 0 ? best : null;
  }, (i, p) => {
    const q = [Math.max(0, Math.min(W / S, Math.round(p.x / S))), Math.max(0, Math.min(H / S, Math.round((H - p.y) / S)))];
    const other = pts[i ^ 1];
    if (q[0] === other[0] && q[1] === other[1]) return;
    pts[i] = q; pendingM = []; draw();
  }, () => { pendingM.forEach(k => completeMission('e1', k)); pendingM = []; });
  $('#ext').onclick = () => { extend = !extend; draw(); };
  $('#rst').onclick = () => { pts = [[3, 3], [10, 3], [8, 1], [12, 6]]; extend = false; draw(); };
  draw(); pendingM = [];
}

/* ================= E6 平行な直線と角 ================= */
function e6() {
  const W = 600, H = 380;
  let beta = 60, tilt = 0;
  app.innerHTML = `${backBar()}<h2>${R('{平行|へいこう}な{直線|ちょくせん}と{角|かく}')}</h2>
  <p class="lead">${R('スライダーを{動|うご}かして、{角|かく}の{大|おお}きさを{調|しら}べよう。')}</p>
  <div class="two"><div class="stage"><svg id="sv" viewBox="0 0 ${W} ${H}"></svg>
    <label class="slider">${R('ななめの{直線|ちょくせん}の{向|む}き')}<input type="range" id="b" min="30" max="150" step="5" value="60"></label>
    <label class="slider">${R('㋑のかたむき')}<input type="range" id="t" min="-15" max="15" step="1" value="0"></label></div>
    <div class="side"><div class="info" id="info"></div>
    <h3>${R('ミッション')}</h3>${missionList('e6', [['m1', '㋑を{平行|へいこう}にして、{同|おな}じ{場所|ばしょ}の{角|かく}が{等|ひと}しいことを{確|たし}かめよう'], ['m2', '㋑をかたむけて、{角|かく}がちがうことを{確|たし}かめよう']])}
    </div></div>`;
  const sv = $('#sv');
  function sectors(c, t, b) { // [開始角, 終了角, 大きさ]
    return [[t, b, b - t], [b, 180 + t, 180 + t - b], [180 + t, b + 180, b - t], [b + 180, 360 + t, 180 + t - b]];
  }
  function draw() {
    const yA = 120, M = [300, 190];
    const tb = Math.tan(beta * Math.PI / 180);
    // ㋐ y=yA, ㋑ は (300,260) を通り、かたむき tilt
    const pA = [M[0] + (M[1] - yA) / (Math.abs(tb) < 1e-9 ? 1e9 : tb), yA];
    const tr = tilt * Math.PI / 180;
    // ㋑: (300,260) + s(cos t, -sin t). 交点 = M + r(cos b, -sin b)
    const B0 = [300, 260];
    const db = [Math.cos(beta * Math.PI / 180), -Math.sin(beta * Math.PI / 180)], dt = [Math.cos(tr), -Math.sin(tr)];
    const den = cross(db, dt); const r = cross(sub(B0, M), dt) / den;
    const pB = [M[0] + db[0] * r, M[1] + db[1] * r];
    let s = L(20, yA, 580, yA, BLUE, 4) + T(10, yA + 6, '㋐', 18, BLUE);
    s += L(B0[0] - dt[0] * 290, B0[1] - dt[1] * 290, B0[0] + dt[0] * 290, B0[1] + dt[1] * 290, ORANGE, 4);
    s += T(B0[0] - dt[0] * 290 - 4, B0[1] - dt[1] * 290 + 22, '㋑', 18, ORANGE);
    s += L(M[0] - db[0] * 190, M[1] - db[1] * 190, M[0] + db[0] * 190, M[1] + db[1] * 190, BLACK, 3);
    const secA = sectors(pA, 0, beta), secB = sectors(pB, tilt, beta);
    const valsA = [secA[0][2], secA[1][2]];
    const colOf = v => v === valsA[0] ? RED : (v === valsA[1] ? GREEN : '#888');
    [[pA, secA], [pB, secB]].forEach(([p, sec]) => {
      sec.forEach(([a1, a2, v]) => {
        const col = colOf(v);
        s += arcPath(p, 26, a1, a2, col, 3);
        const mid = (a1 + a2) / 2 * Math.PI / 180;
        s += T(p[0] + 50 * Math.cos(mid), p[1] - 50 * Math.sin(mid) + 6, v + '°', 15, col, 'middle', true);
      });
    });
    sv.innerHTML = s;
    let info;
    if (tilt === 0) {
      info = `<div class="big-ok">${R('㋐と㋑は{平行|へいこう}')}</div><p>${R('{同|おな}じ{場所|ばしょ}の{角|かく}は、{同|おな}じ{色|いろ}で{同|おな}じ{大|おお}きさになっているね。')}</p><p class="note">${R('{平行|へいこう}な{直線|ちょくせん}は、ほかの{直線|ちょくせん}と{等|ひと}しい{角度|かくど}で{交|まじ}わる。')}</p><p>${R('となりどうしの{角|かく}をたすと')} ${valsA[0]}°＋${valsA[1]}°＝180°</p>`;
    } else {
      info = `<div class="big-ng">${R('㋐と㋑は{平行|へいこう}ではない')}</div><p>${R('㋑の{角|かく}(はい{色|いろ})は、㋐の{角|かく}とちがう{大|おお}きさになったね。')}</p>`;
    }
    $('#info').innerHTML = info;
  }
  $('#b').oninput = e => { beta = +e.target.value; draw(); if (tilt === 0) completeMission('e6', 'm1'); };
  $('#t').oninput = e => { tilt = +e.target.value; draw(); if (tilt !== 0) completeMission('e6', 'm2'); else completeMission('e6', 'm1'); };
  draw();
}

/* ================= E2 三角じょうぎ ================= */
function e2(mode = 'para') {
  const W = 600, H = 400;
  const A0 = [60, 320], A1 = [560, 220];
  const d = norm(sub(A1, A0)); const n = [d[1], -d[0]]; // n: 上向き
  const R0 = [A0[0] + d[0] * 130, A0[1] + d[1] * 130];
  const Apt = mode === 'para' ? [360, 120] : [380, 110];
  const axis = mode === 'para' ? n : d;                 // すべらせる向き
  const sStar = dotp(sub(Apt, R0), axis);
  let step = 1, s = 0, drawn = false, warn = '';
  app.innerHTML = `${backBar()}<h2>${R('{三角|さんかく}じょうぎで{線|せん}をひこう')}</h2>
   <div class="tabs"><button class="${mode === 'para' ? 'on' : ''}" onclick="go('e2','para')">${R('{平行|へいこう}な{線|せん}')}</button><button class="${mode === 'perp' ? 'on' : ''}" onclick="go('e2','perp')">${R('{垂直|すいちょく}な{線|せん}')}</button></div>
   <p class="lead">${R(mode === 'para' ? '{点|てん}Aを{通|とお}り、{直線|ちょくせん}㋐に{平行|へいこう}な{直線|ちょくせん}をひこう。' : '{点|てん}Aを{通|とお}り、{直線|ちょくせん}㋐に{垂直|すいちょく}な{直線|ちょくせん}をひこう。')}</p>
   <div class="two"><div class="stage"><svg id="sv" viewBox="0 0 ${W} ${H}" class="touch"></svg></div>
   <div class="side"><ol class="steps" id="steps"></ol><div class="info" id="info"></div>
   <h3>${R('ミッション')}</h3>${missionList('e2', [['para', '{平行|へいこう}な{線|せん}をひこう'], ['perp', '{垂直|すいちょく}な{線|せん}をひこう']])}</div></div>`;
  const sv = $('#sv');
  const add = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  function tri(pts, fill, stroke, op = 0.8, extra = '') { return `<polygon points="${pts.map(p => p.join(',')).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="2"${extra}/>`; }
  function draw() {
    let g = L(...A0, ...A1, BLACK, 3.5) + T(A0[0] - 14, A0[1] + 8, '㋐', 18);
    const Rv = add(R0, axis, s);
    let T1, T2;
    if (mode === 'para') {
      T1 = [Rv, add(Rv, d, 190), add(Rv, n, 110)];
      T2 = [add(R0, n, -50), add(R0, n, 270), add(add(R0, n, -50), d, -120)];
    } else {
      T1 = [Rv, add(Rv, d, -110), add(Rv, n, 190)];
      T2 = [add(R0, d, -100), add(R0, d, 320), add(add(R0, d, -100), n, -90)];
    }
    if (step >= 2) { const c2 = T2.reduce((a, p) => [a[0] + p[0] / 3, a[1] + p[1] / 3], [0, 0]); g += tri(T2, '#d9d9d9', '#666', 0.9, ' id="t2"') + T(c2[0], c2[1] + 5, 'おさえる', 15, '#333', 'middle', true); }
    if (step >= 2 || step === 1) g += tri(T1, '#cfe3fa', BLUE, 0.85, ' id="t1"');
    if (step >= 1) g += rmark(Rv, mode === 'para' ? d : [-d[0], -d[1]], n, 14, BLUE);
    if (step === 3) { const c = T1.reduce((a, p) => [a[0] + p[0] / 3, a[1] + p[1] / 3], [0, 0]); g += T(c[0], c[1] + 5, 'すべらせる', 14, BLUE, 'middle', true); }
    if (drawn) {
      const dir = mode === 'para' ? d : n;
      g += L(...add(Apt, dir, -260), ...add(Apt, dir, 260), RED, 3.5);
      if (mode === 'perp') { const f = add(R0, d, sStar); g += rmark(f, d, n, 14, RED); }
    }
    g += `<circle cx="${Apt[0]}" cy="${Apt[1]}" r="6" fill="${RED}"/>` + T(Apt[0] + 16, Apt[1] - 8, 'A', 20, RED, 'start', true);
    sv.innerHTML = g;
    const st = [
      mode === 'para' ? '{三角|さんかく}じょうぎを{直線|ちょくせん}㋐に{合|あ}わせる' : '{三角|さんかく}じょうぎの{直角|ちょっかく}の{辺|へん}を{直線|ちょくせん}㋐に{合|あ}わせる',
      'もう1まいの{三角|さんかく}じょうぎを{当|あ}てて、しっかりおさえる',
      '{青|あお}い{三角|さんかく}じょうぎを、{点|てん}Aまですべらせる',
      '{点|てん}Aを{通|とお}る{線|せん}をひく'];
    const BTN = ['', '{合|あ}わせる', 'おさえる', '', '{線|せん}をひく'];
    $('#steps').innerHTML = st.map((t, i) => `<li class="${(i + 1 < step || drawn) ? 'done' : (i + 1 === step ? 'now' : '')}">${R(t)}${i + 1 === step && step !== 3 && !drawn ? ` <button class="mini" id="stepBtn">${R(BTN[step])}</button>` : ''}</li>`).join('');
    const sb = $('#stepBtn'); if (sb) sb.onclick = () => { if (step === 4) { drawn = true; completeMission('e2', mode); } else step++; draw(); };
    let info = warn;
    if (step === 3) info += `<p>${R('{青|あお}い{三角|さんかく}じょうぎをドラッグしよう。')}</p>`;
    if (drawn) info = `<div class="big-ok">${R('できた！')}</div><p>${R(mode === 'para' ? '{三角|さんかく}じょうぎの{辺|へん}が㋐と{同|おな}じ{向|む}きのまま{動|うご}いたので、{平行|へいこう}な{線|せん}がひけたよ。' : '{三角|さんかく}じょうぎの{直角|ちょっかく}を{使|つか}ったので、{垂直|すいちょく}な{線|せん}がひけたよ。')}</p><button class="sub" onclick="go('e2','${mode}')">${R('もう{一度|いちど}')}</button>`;
    $('#info').innerHTML = info;
  }
  dragger(sv, (p, e) => {
    const id = e.target && e.target.id;
    if (id === 't2') { warn = `<p class="warn">${R('おさえている{三角|さんかく}じょうぎは{動|うご}かさないよ！ずれると{線|せん}もずれてしまう。')}</p>`; draw(); return null; }
    if (step === 3 && id === 't1') return { start: [p.x, p.y], s0: s };
    return null;
  }, (h, p) => {
    let ns = h.s0 + dotp([p.x - h.start[0], p.y - h.start[1]], axis);
    ns = Math.max(Math.min(ns, 260), -200);
    if (Math.abs(ns - sStar) < 14) ns = sStar;
    s = ns; warn = ''; draw();
  }, () => { if (Math.abs(s - sStar) < 1e-6) { step = 4; draw(); } });
  draw();
}

/* ================= E3 方眼で線をひこう ================= */
function e3() {
  const DIRS = [[3, 1], [2, 1], [1, 2], [3, 2], [2, 3], [1, 3], [3, -1], [2, -1], [4, 1], [1, -2]];
  const g = makeGrid(12, 8, 40);
  let task, taps = [], hint = false, checked = null, count = 0;
  function newTask() {
    const d = DIRS[Math.floor(Math.random() * DIRS.length)];
    const mode = Math.random() < 0.5 ? 'para' : 'perp';
    const st = d[1] >= 0 ? [1, 1] : [1, 1 - d[1] * 1];
    const seg = [st, [st[0] + d[0], st[1] + d[1]]];
    const v = mode === 'para' ? d : [-d[1], d[0]];
    let P, tries = 0;
    do {
      P = [5 + Math.floor(Math.random() * 5), 1 + Math.floor(Math.random() * 6)];
      tries++;
    } while (tries < 200 && (cross(sub(P, seg[0]), d) === 0 || !([[P[0] + v[0], P[1] + v[1]], [P[0] - v[0], P[1] - v[1]]].some(q => q[0] >= 0 && q[0] <= 12 && q[1] >= 0 && q[1] <= 8))));
    task = { d, mode, seg, P }; taps = []; hint = false; checked = null;
  }
  app.innerHTML = `${backBar()}<h2>${R('{方眼|ほうがん}で{線|せん}をひこう')}</h2>
   <p class="lead" id="lead"></p>
   <div class="two"><div class="stage"><svg id="sv" viewBox="0 0 ${g.W} ${g.H}" class="touch"></svg>
   <div class="row"><button class="sub" id="undo">${R('やり{直|なお}す')}</button><button class="sub" id="hint">${R('ヒント')}</button><button id="chk">${R('こたえあわせ')}</button><button class="sub" id="nxt">${R('つぎの{問題|もんだい}')}</button></div></div>
   <div class="side"><div class="info" id="info"></div>
   <h3>${R('ミッション')}</h3>${missionList('e3', [['c1', '1{問|もん}せいかい'], ['c3', '3{問|もん}せいかい'], ['c5', '5{問|もん}せいかい'], ['para', '{平行|へいこう}な{線|せん}をひく'], ['perp', '{垂直|すいちょく}な{線|せん}をひく']])}</div></div>`;
  const sv = $('#sv');
  function draw() {
    const { d, mode, seg, P } = task;
    $('#lead').innerHTML = R(`{点|てん}Pを{通|とお}り、㋐に[[${mode === 'para' ? '{平行|へいこう}' : '{垂直|すいちょく}'}]]な{直線|ちょくせん}をひこう。2つの{点|てん}をタップしてね。`);
    let s = g.lines();
    // ㋐の進み方
    s += g.seg(seg[0], [seg[1][0], seg[0][1]], '#999', 2, '5,4') + g.seg([seg[1][0], seg[0][1]], seg[1], '#999', 2, '5,4');
    s += g.seg(seg[0], seg[1], BLUE, 4);
    const p0 = g.P(...seg[0]); s += T(p0[0] - 14, p0[1] + 6, '㋐', 18, BLUE, 'middle', true);
    if (hint) {
      const v = mode === 'para' ? d : [-d[1], d[0]];
      const q = [P[0] + v[0], P[1] + v[1]]; const r = (q[0] >= 0 && q[0] <= 12 && q[1] >= 0 && q[1] <= 8) ? q : [P[0] - v[0], P[1] - v[1]];
      const vv = sub(r, P);
      s += g.seg(P, [P[0] + vv[0], P[1]], GREEN, 2.5, '5,4') + g.seg([P[0] + vv[0], P[1]], r, GREEN, 2.5, '5,4');
      s += `<circle cx="${g.P(...r)[0]}" cy="${g.P(...r)[1]}" r="7" fill="none" stroke="${GREEN}" stroke-width="3"/>`;
    }
    if (taps.length === 2) {
      const dd = sub(taps[1], taps[0]);
      const [a, b] = g.fullLine(taps[0], dd);
      s += g.seg(a, b, checked === false ? RED : (checked ? GREEN : ORANGE), 2, '6,5');
      s += g.seg(taps[0], taps[1], checked === false ? RED : (checked ? GREEN : ORANGE), 4);
    }
    taps.forEach(t => { const q = g.P(...t); s += `<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="${ORANGE}"/>`; });
    const pp = g.P(...P); s += `<circle cx="${pp[0]}" cy="${pp[1]}" r="7" fill="${RED}"/>` + T(pp[0] + 14, pp[1] - 10, 'P', 20, RED, 'start', true);
    sv.innerHTML = s;
    let info = `<p>${R('㋐の{進|すす}み{方|かた}')}：<b>${R(stepText(d))}</b></p>`;
    if (taps.length === 2) info += `<p>${R('あなたの{線|せん}')}：<b>${R(stepText(sub(taps[1], taps[0])))}</b></p>`;
    if (hint) info += `<p class="note">${R(mode === 'para' ? 'ヒント：{平行|へいこう}は、㋐と{同|おな}じ{進|すす}み{方|かた}。' : `ヒント：{垂直|すいちょく}は、{進|すす}み{方|かた}を90°{回|まわ}す。「${stepText(d)}」→「${stepText([-d[1], d[0]])}」`)}</p>`;
    if (checked != null) info += checked ? `<div class="big-ok">${R('せいかい！')}</div>` : `<div class="big-ng">${R('もう{少|すこ}し')}</div><p>${R(checked === false ? lastMsg : '')}</p>`;
    info += `<p class="small">${R('せいかいした{数|かず}')}：${store.e3 || 0}</p>`;
    $('#info').innerHTML = info;
  }
  let lastMsg = '';
  sv.addEventListener('pointerdown', e => {
    const q = g.near(svgPt(sv, e)); if (!q) return;
    if (taps.length >= 2) taps = [];
    if (taps.length === 1 && taps[0][0] === q[0] && taps[0][1] === q[1]) return;
    taps.push(q); checked = null; draw();
  });
  $('#undo').onclick = () => { taps = []; checked = null; draw(); };
  $('#hint').onclick = () => { hint = true; draw(); };
  $('#nxt').onclick = () => { newTask(); draw(); };
  $('#chk').onclick = () => {
    if (taps.length < 2) { toast('2つの{点|てん}をタップしてね'); return; }
    const r = judgeLine(task, taps); checked = r.ok; lastMsg = r.msg;
    if (r.ok) {
      store.e3 = (store.e3 || 0) + 1; save();
      completeMission('e3', task.mode);
      if (store.e3 >= 1) completeMission('e3', 'c1'); if (store.e3 >= 3) completeMission('e3', 'c3'); if (store.e3 >= 5) completeMission('e3', 'c5');
    }
    draw();
  };
  newTask(); draw();
}
function judgeLine(task, taps) {
  const { d, mode, P } = task;
  const s = sub(taps[1], taps[0]);
  const throughP = cross(sub(P, taps[0]), s) === 0;
  const isPara = cross(d, s) === 0, isPerp = dotp(d, s) === 0;
  const want = mode === 'para' ? isPara : isPerp;
  if (want && throughP) return { ok: true, msg: '' };
  if (want && !throughP) return { ok: false, msg: '{向|む}きは{合|あ}っているけれど、{点|てん}Pを{通|とお}っていないよ。' };
  if (mode === 'perp' && cross([d[1], d[0]], s) === 0) return { ok: false, msg: '{数字|すうじ}を{入|い}れかえただけでは{垂直|すいちょく}にならないよ。{進|すす}み{方|かた}を90°{回|まわ}そう。', tag: 'swap' };
  if (mode === 'perp' && isPara) return { ok: false, msg: 'それは㋐に{平行|へいこう}な{線|せん}だよ。{垂直|すいちょく}は{進|すす}み{方|かた}を90°{回|まわ}す。' };
  if (mode === 'para' && isPerp) return { ok: false, msg: 'それは㋐に{垂直|すいちょく}な{線|せん}だよ。{平行|へいこう}は{同|おな}じ{進|すす}み{方|かた}。' };
  return { ok: false, msg: '{進|すす}み{方|かた}がちがうよ。㋐の{進|すす}み{方|かた}を{数|かぞ}えなおそう。' };
}

/* ================= E4 四角形メーカー ================= */
function e4() {
  const g = makeGrid(12, 9, 40);
  let P = [[2, 1], [9, 1], [8, 6], [3, 6]];
  let showDiag = false;
  app.innerHTML = `${backBar()}<h2>${R('{四角形|しかくけい}メーカー')}</h2>
   <p class="lead">${R('{頂点|ちょうてん}A・B・C・Dをドラッグして、いろいろな{四角形|しかくけい}をつくろう。')}</p>
   <div class="two"><div class="stage"><svg id="sv" viewBox="0 0 ${g.W} ${g.H}" class="touch"></svg>
   <div class="row"><button class="sub" id="dg">${R('{対角線|たいかくせん}を{見|み}る')}</button><button class="sub" id="rst">${R('もとにもどす')}</button></div></div>
   <div class="side"><div class="info" id="info"></div>
   <h3>${R('ミッション')}</h3>${missionList('e4', [
      ['trap', '{台形|だいけい}'], ['para', '{平行四辺形|へいこうしへんけい}({長方形|ちょうほうけい}・ひし{形|がた}でない)'], ['rhombus', 'ひし{形|がた}({正方形|せいほうけい}でない)'],
      ['rect', '{長方形|ちょうほうけい}({正方形|せいほうけい}でない)'], ['square', '{正方形|せいほうけい}'], ['tsq', 'かたむいた{正方形|せいほうけい}'],
      ['ttrap', '{平行|へいこう}な{辺|へん}がななめの{台形|だいけい}'], ['dperp', '{対角線|たいかくせん}が{垂直|すいちょく}に{交|まじ}わる{四角形|しかくけい}']])}</div></div>`;
  const sv = $('#sv');
  const PAIRC = [RED, GREEN];
  function draw() {
    const c = classify(P, 1e-9);
    const X = P.map(p => g.P(...p));
    let s = g.lines();
    s += `<polygon points="${X.map(p => p.join(',')).join(' ')}" fill="#eef5fd" fill-opacity=".85" stroke="none"/>`;
    for (let i = 0; i < 4; i++) {
      let col = BLACK;
      if (c.ok && c.convex) { if (c.par1 && (i === 0 || i === 2)) col = PAIRC[0]; if (c.par2 && (i === 1 || i === 3)) col = PAIRC[1]; }
      s += L(...X[i], ...X[(i + 1) % 4], col, 4);
      if (c.ok && c.grp && c.grp[i] > 0) { // 等しい辺の印
        const a = X[i], b = X[(i + 1) % 4]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const u = norm(sub(b, a)); const nn = [-u[1], u[0]];
        for (let k = 0; k < c.grp[i]; k++) { const o = (k - (c.grp[i] - 1) / 2) * 6; const q = [m[0] + u[0] * o, m[1] + u[1] * o]; s += L(q[0] - nn[0] * 8, q[1] - nn[1] * 8, q[0] + nn[0] * 8, q[1] + nn[1] * 8, '#333', 2.5); }
      }
    }
    if (c.ok && c.convex) c.right.forEach((r, i) => { if (r) s += rmark(X[i], norm(sub(X[(i + 1) % 4], X[i])), norm(sub(X[(i + 3) % 4], X[i])), 13, '#7a3db8'); });
    if (showDiag) {
      s += L(...X[0], ...X[2], '#8a5a00', 2.5, '7,5') + L(...X[1], ...X[3], '#8a5a00', 2.5, '7,5');
      if (c.ok && c.diag && c.diag.mid) { const m = [(X[0][0] + X[2][0]) / 2, (X[0][1] + X[2][1]) / 2]; s += `<circle cx="${m[0]}" cy="${m[1]}" r="5" fill="#8a5a00"/>`; }
    }
    ['A', 'B', 'C', 'D'].forEach((n, i) => {
      const q = X[i]; s += `<circle cx="${q[0]}" cy="${q[1]}" r="15" fill="${BLUE}" fill-opacity=".25" stroke="${BLUE}" stroke-width="2.5"/>` + T(q[0], q[1] + 6, n, 16, BLUE, 'middle', true);
    });
    sv.innerHTML = s;
    let info;
    if (!c.ok) info = `<div class="big-ng">${R('{四角形|しかくけい}になっていないよ')}</div><p>${R(c.why)}</p>`;
    else {
      info = `<div class="qname">${R(c.name)}</div>`;
      if (c.nakama) info += `<p class="note">${R(c.nakama)}</p>`;
      if (c.convex) {
        info += `<table class="ptable"><tr><th>${R('{平行|へいこう}な{辺|へん}の{組|くみ}')}</th><td>${c.pairs}${R('{組|くみ}')}</td></tr>
          <tr><th>${R('{辺|へん}の{長|なが}さ')}</th><td>${R(c.allEq ? '4つとも{等|ひと}しい' : (c.grp.some(x => x > 0) ? '{等|ひと}しい{辺|へん}がある({線|せん}の{印|しるし})' : 'みんなちがう'))}</td></tr>
          <tr><th>${R('{直角|ちょっかく}')}</th><td>${c.rightN}こ</td></tr></table>`;
        if (showDiag) info += `<table class="ptable"><tr><th colspan="2">${R('{対角線|たいかくせん}')}</th></tr>
          <tr><th>${R('{長|なが}さが{等|ひと}しい')}</th><td>${c.diag.eq ? '○' : '×'}</td></tr>
          <tr><th>${R('{真|ま}ん{中|なか}の{点|てん}で{交|まじ}わる')}</th><td>${c.diag.mid ? '○' : '×'}</td></tr>
          <tr><th>${R('{垂直|すいちょく}に{交|まじ}わる')}</th><td>${c.diag.perp ? '○' : '×'}</td></tr></table>`;
        info += `<p class="small">${R('{同|おな}じ{色|いろ}の{辺|へん}が{平行|へいこう}。むらさきの{印|しるし}は{直角|ちょっかく}。')}</p>`;
      }
    }
    $('#info').innerHTML = info;
    return c;
  }
  function checkMissions(c) {
    if (!c.ok || !c.convex) return;
    if (c.kind === 'trap') completeMission('e4', 'trap');
    if (c.kind === 'para') completeMission('e4', 'para');
    if (c.kind === 'rhombus') completeMission('e4', 'rhombus');
    if (c.kind === 'rect') completeMission('e4', 'rect');
    if (c.kind === 'square') { completeMission('e4', 'square'); if (c.S.every(v => v[0] !== 0 && v[1] !== 0)) completeMission('e4', 'tsq'); }
    if (c.kind === 'trap') { const ps = c.par1 ? [c.S[0], c.S[2]] : [c.S[1], c.S[3]]; if (ps.every(v => v[0] !== 0 && v[1] !== 0)) completeMission('e4', 'ttrap'); }
    if (c.diag.perp) completeMission('e4', 'dperp');
  }
  dragger(sv, p => {
    let best = -1, bd = 34;
    P.forEach((q, i) => { const x = g.P(...q); const dd = Math.hypot(x[0] - p.x, x[1] - p.y); if (dd < bd) { bd = dd; best = i; } });
    return best >= 0 ? best : null;
  }, (i, p) => {
    const q = g.near(p); if (!q) return;
    if (P.some((r, k) => k !== i && r[0] === q[0] && r[1] === q[1])) return;
    P[i] = q; draw();
  }, () => checkMissions(draw()));
  $('#dg').onclick = () => { showDiag = !showDiag; $('#dg').innerHTML = R(showDiag ? '{対角線|たいかくせん}をかくす' : '{対角線|たいかくせん}を{見|み}る'); draw(); };
  $('#rst').onclick = () => { P = [[2, 1], [9, 1], [8, 6], [3, 6]]; draw(); };
  draw();
}

/* ================= E5 対角線から四角形 ================= */
function e5() {
  const W = 520, H = 400, U = 30, O = [260, 200];
  let st = { l1: 6, l2: 4, ang: 90, p1: 0.5, p2: 0.5 };
  app.innerHTML = `${backBar()}<h2>${R('{対角線|たいかくせん}から{四角形|しかくけい}')}</h2>
   <p class="lead">${R('2{本|ほん}の{対角線|たいかくせん}の{長|なが}さ・{交|まじ}わる{角度|かくど}・{交|まじ}わる{場所|ばしょ}を{変|か}えてみよう。')}</p>
   <div class="two"><div class="stage"><svg id="sv" viewBox="0 0 ${W} ${H}"></svg>
   <div class="sliders">
    <label class="slider">${R('{対角線|たいかくせん}AC の{長|なが}さ')} <b id="v_l1"></b><input type="range" id="l1" min="2" max="9" step="1"></label>
    <label class="slider">${R('{対角線|たいかくせん}BD の{長|なが}さ')} <b id="v_l2"></b><input type="range" id="l2" min="2" max="9" step="1"></label>
    <label class="slider">${R('{交|まじ}わる{角度|かくど}')} <b id="v_ang"></b><input type="range" id="ang" min="30" max="90" step="5"></label>
    <label class="slider">${R('ACのどこで{交|まじ}わる')} <b id="v_p1"></b><input type="range" id="p1" min="0.2" max="0.8" step="0.1"></label>
    <label class="slider">${R('BDのどこで{交|まじ}わる')} <b id="v_p2"></b><input type="range" id="p2" min="0.2" max="0.8" step="0.1"></label>
   </div></div>
   <div class="side"><div class="info" id="info"></div>
   <h3>${R('ミッション')}</h3>${missionList('e5', [['square', '{正方形|せいほうけい}'], ['rhombus', 'ひし{形|がた}'], ['rect', '{長方形|ちょうほうけい}'], ['para', '{平行四辺形|へいこうしへんけい}'], ['trap', '{台形|だいけい}'], ['none', '{名前|なまえ}のない{四角形|しかくけい}']])}</div></div>`;
  const sv = $('#sv');
  ['l1', 'l2', 'ang', 'p1', 'p2'].forEach(k => { const el = $('#' + k); el.value = st[k]; el.oninput = () => { st[k] = +el.value; draw(); }; el.onchange = () => check(); });
  function pos(v) { const m = { 0.2: '{左|ひだり}より', 0.3: '{左|ひだり}より', 0.4: '{少|すこ}し{左|ひだり}', 0.5: '{真|ま}ん{中|なか}', 0.6: '{少|すこ}し{右|みぎ}', 0.7: '{右|みぎ}より', 0.8: '{右|みぎ}より' }; return m[Math.round(v * 10) / 10] || ''; }
  let lastC = null;
  function draw() {
    const { l1, l2, ang, p1, p2 } = st;
    const u = [1, 0], v = [Math.cos(ang * Math.PI / 180), Math.sin(ang * Math.PI / 180)];
    // 数学座標(上が+)
    const A = [-l1 * p1, 0], C = [l1 * (1 - p1), 0], B = [-v[0] * l2 * p2, -v[1] * l2 * p2], D = [v[0] * l2 * (1 - p2), v[1] * l2 * (1 - p2)];
    const P = [A, B, C, D];
    const c = classify(P, 1e-7); lastC = c;
    const X = q => [O[0] + q[0] * U, O[1] - q[1] * U];
    let s = '';
    for (let x = 0; x <= W; x += U) s += L(x, 0, x, H, '#eef3fa', 1);
    for (let y = 0; y <= H; y += U) s += L(0, y, W, y, '#eef3fa', 1);
    s += `<polygon points="${P.map(q => X(q).join(',')).join(' ')}" fill="#eef5fd" stroke="${BLUE}" stroke-width="4"/>`;
    s += L(...X(A), ...X(C), '#8a5a00', 3) + L(...X(B), ...X(D), '#8a5a00', 3);
    if (ang === 90) s += rmark(X([0, 0]), [1, 0], [0, -1], 12, RED); else s += arcPath(X([0, 0]), 22, 0, ang, RED) + T(X([0, 0])[0] + 34, X([0, 0])[1] - 10, ang + '°', 14, RED, 'start');
    s += `<circle cx="${O[0]}" cy="${O[1]}" r="5" fill="${RED}"/>`;
    [['A', A, -18, 6], ['B', B, 0, 24], ['C', C, 18, 6], ['D', D, 0, -12]].forEach(([n, q, dx, dy]) => { const x = X(q); s += T(x[0] + dx, x[1] + dy, n, 18, BLUE, 'middle', true); });
    sv.innerHTML = s;
    $('#v_l1').textContent = l1 + 'cm'; $('#v_l2').textContent = l2 + 'cm'; $('#v_ang').textContent = ang + '°';
    $('#v_p1').innerHTML = R(pos(p1)); $('#v_p2').innerHTML = R(pos(p2));
    let info = `<div class="qname">${R(c.ok ? c.name : '—')}</div>`;
    if (c.nakama) info += `<p class="note">${R(c.nakama)}</p>`;
    info += `<table class="ptable"><tr><th>${R('{長|なが}さが{等|ひと}しい')}</th><td>${l1 === l2 ? '○' : '×'}</td></tr>
      <tr><th>${R('{真|ま}ん{中|なか}の{点|てん}で{交|まじ}わる')}</th><td>${p1 === 0.5 && p2 === 0.5 ? '○' : '×'}</td></tr>
      <tr><th>${R('{垂直|すいちょく}に{交|まじ}わる')}</th><td>${ang === 90 ? '○' : '×'}</td></tr></table>
      <p class="small">${R('{台形|だいけい}は、2{本|ほん}の{対角線|たいかくせん}を{同|おな}じわりあいで{分|わ}ける{点|てん}で{交|まじ}わるとできるよ。')}</p>`;
    $('#info').innerHTML = info;
  }
  function check() { const c = lastC; if (c && c.ok && c.convex && ['square', 'rhombus', 'rect', 'para', 'trap', 'none'].includes(c.kind)) completeMission('e5', c.kind); }
  draw();
}

/* ================= チャレンジ問題 ================= */
const SECS = { 1: '{垂直|すいちょく}', 2: '{平行|へいこう}', 3: '{方眼|ほうがん}と{三角|さんかく}じょうぎ', 4: '{四角形|しかくけい}' };
const ptOfQ = q => DATA.points[q.pt - 1];
function quizMenu() {
  const wrongIds = DATA.quiz.filter(q => store.ans[q.id] && !store.ans[q.id].ok).map(q => q.id);
  const fresh = DATA.quiz.filter(q => !store.ans[q.id]).map(q => q.id);
  app.innerHTML = `${backBar('home', 'はじめへ')}<h2>${R('チャレンジ{問題|もんだい}')}</h2>
   <div class="menu">
    <button class="big b2" onclick="startQuiz(DATA.quiz.map(q=>q.id))">${R('ぜんぶ　' + DATA.quiz.length + '{問|もん}')}</button>
    ${fresh.length && fresh.length < DATA.quiz.length ? `<button class="big b1" onclick='startQuiz(${JSON.stringify(fresh)})'>${R('まだといていない{問題|もんだい}　' + fresh.length + '{問|もん}')}</button>` : ''}
    ${wrongIds.length ? `<button class="big b3" onclick='startQuiz(${JSON.stringify(wrongIds)})'>${R('まちがえた{問題|もんだい}だけ　' + wrongIds.length + '{問|もん}')}</button>` : ''}
   </div>
   <h3>${R('まとまりごとに')}</h3>
   <div class="chips">${[1, 2, 3, 4].map(sec => { const ids = DATA.quiz.filter(q => ptOfQ(q).sec === sec).map(q => q.id); return `<button onclick='startQuiz(${JSON.stringify(ids)})'>${R(SECS[sec])}（${ids.length}）</button>`; }).join('')}</div>
   <h3>${R('ポイントごとに')}</h3>
   <div class="chips">${DATA.points.map(p => { const ids = DATA.quiz.filter(q => q.pt === p.no).map(q => q.id); const st = ptStatus(p.no); return `<button class="st-${st.cls}" onclick='startQuiz(${JSON.stringify(ids)})'>${p.no}. ${R(p.title)} <span class="badge">${st.mark}</span></button>`; }).join('')}</div>`;
}
let Qs = { list: [], i: 0, results: [] };
function startQuiz(ids) {
  Qs = { list: ids.map(id => DATA.quiz.find(q => q.id === id)), i: 0, results: [] };
  cleanup = null; showQ();
}
function showQ() {
  window.scrollTo(0, 0);
  const q = Qs.list[Qs.i]; const n = Qs.list.length;
  let body = '';
  if (q.fig) body += `<div class="fig">${q.fig}</div>`;
  if (q.type === 'choice') {
    const long = q.ch.some(c => plain(c).length > 8);
    body += `<div class="choices ${long ? '' : 'g2'}">${q.ch.map((c, i) => `<button data-i="${i}">${R(c)}</button>`).join('')}</div>`;
  } else if (q.type === 'num') {
    body += `<div class="numrow"><input id="numIn" inputmode="numeric" pattern="[0-9]*" maxlength="3" autocomplete="off"> <span>${q.unit}</span><button id="numOk">${R('こたえる')}</button></div>`;
  } else if (q.type === 'gridline' || q.type === 'gridpts') {
    body += `<div class="fig"><svg id="gq" class="touch"></svg></div><div class="row"><button class="sub" id="gReset">${R('やり{直|なお}す')}</button><button id="gOk">${R('こたえる')}</button></div>`;
  }
  app.innerHTML = `<div class="backbar"><button class="sub" onclick="if(confirm('とちゅうでやめますか？'))finishQuiz()">${R('やめる')}</button></div>
   <div class="qn">${Qs.i + 1} / ${n}　<span class="ptag">${R('ポイント' + q.pt + '：' + DATA.points[q.pt - 1].title)}</span></div>
   <div class="prog"><i style="width:${Qs.i / n * 100}%"></i></div>
   <div class="q">${R(q.q)}</div>${body}<div class="fb" id="fb"></div>`;
  let done = false;
  const finish = (ok, chosen, msg) => {
    if (done) return; done = true;
    Qs.results.push({ id: q.id, ok });
    const prev = store.ans[q.id];
    store.ans[q.id] = { ok, chosen, msg: ok ? '' : msg, tries: (prev ? prev.tries : 0) + 1, first: prev ? prev.first : ok, t: Date.now() };
    save();
    const fb = $('#fb'); fb.className = 'fb show ' + (ok ? 'good' : 'bad');
    const last = Qs.i === n - 1; const p = DATA.points[q.pt - 1];
    fb.innerHTML = `<div class="res">${ok ? '○ せいかい！' : '✕ ざんねん'}</div>
      ${!ok && msg ? `<p class="why">${R(msg)}</p>` : ''}<p>${R(q.ex)}</p>
      <div class="row"><button class="sub" onclick="openPoint(${p.no})">${R('ポイント' + p.no + 'を{見|み}る')}</button>
      <button onclick="${last ? 'finishQuiz()' : 'Qs.i++;showQ()'}">${R(last ? 'けっかを{見|み}る' : 'つぎへ ▶')}</button></div>`;
    setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };
  if (q.type === 'choice') {
    app.querySelectorAll('.choices button').forEach(b => b.onclick = () => {
      if (done) return;
      const i = +b.dataset.i; const ok = i === q.ans;
      app.querySelectorAll('.choices button').forEach((bb, k) => { bb.disabled = true; if (k === q.ans) bb.classList.add('right'); else if (k === i) bb.classList.add('wrong'); });
      finish(ok, i, q.fb ? q.fb[i] : '');
    });
  } else if (q.type === 'num') {
    const inp = $('#numIn'); inp.focus();
    const go2 = () => {
      const v = parseInt(inp.value.replace(/[^0-9]/g, ''), 10); if (isNaN(v)) { toast('{数|かず}を{入|い}れてね'); return; }
      const ok = v === q.ans; inp.disabled = true; $('#numOk').disabled = true;
      inp.classList.add(ok ? 'right' : 'wrong');
      finish(ok, v, ok ? '' : ((q.fbnum && q.fbnum[v]) || `{正|ただ}しい{答|こた}えは ${q.ans}${q.unit}。`));
    };
    $('#numOk').onclick = go2; inp.addEventListener('keydown', e => { if (e.key === 'Enter') go2(); });
  } else if (q.type === 'gridline') {
    gridLineQ(q, finish);
  } else if (q.type === 'gridpts') {
    gridPtsQ(q, finish);
  }
}
function gridLineQ(q, finish) {
  const g = makeGrid(q.grid[0], q.grid[1], 40); const sv = $('#gq');
  sv.setAttribute('viewBox', `0 0 ${g.W} ${g.H}`); sv.style.maxWidth = g.W + 'px';
  const d = sub(q.seg[1], q.seg[0]);
  let taps = [], result = null;
  function draw() {
    let s = g.lines() + g.seg(q.seg[0], q.seg[1], BLUE, 4);
    const p0 = g.P(...q.seg[0]); s += T(p0[0] - 14, p0[1] + 6, '㋐', 18, BLUE, 'middle', true);
    if (taps.length === 2) { const [a, b] = g.fullLine(taps[0], sub(taps[1], taps[0])); const col = result == null ? ORANGE : (result ? GREEN : RED); s += g.seg(a, b, col, 2, '6,5') + g.seg(taps[0], taps[1], col, 4); }
    if (result === false) { const v = q.mode === 'para' ? d : [-d[1], d[0]]; const [a, b] = g.fullLine(q.P, v); s += g.seg(a, b, GREEN, 3); }
    taps.forEach(t => { const x = g.P(...t); s += `<circle cx="${x[0]}" cy="${x[1]}" r="8" fill="${ORANGE}"/>`; });
    const pp = g.P(...q.P); s += `<circle cx="${pp[0]}" cy="${pp[1]}" r="7" fill="${RED}"/>` + T(pp[0] + 14, pp[1] - 10, 'P', 20, RED, 'start', true);
    sv.innerHTML = s;
  }
  sv.addEventListener('pointerdown', e => {
    if (result != null) return;
    const t = g.near(svgPt(sv, e)); if (!t) return;
    if (taps.length >= 2) taps = [];
    if (taps.length === 1 && taps[0][0] === t[0] && taps[0][1] === t[1]) return;
    taps.push(t); draw();
  });
  $('#gReset').onclick = () => { if (result == null) { taps = []; draw(); } };
  $('#gOk').onclick = () => {
    if (result != null) return;
    if (taps.length < 2) { toast('2つの{点|てん}をタップしてね'); return; }
    const r = judgeLine({ d, mode: q.mode, P: q.P }, taps); result = r.ok; draw();
    finish(r.ok, taps.map(t => t.join(',')).join(' '), r.ok ? '' : r.msg + '({緑|みどり}の{線|せん}がせいかい)');
  };
  draw();
}
function gridPtsQ(q, finish) {
  const g = makeGrid(q.grid[0], q.grid[1], 40); const sv = $('#gq');
  sv.setAttribute('viewBox', `0 0 ${g.W} ${g.H}`); sv.style.maxWidth = g.W + 'px';
  let sel = [], result = null;
  const key = p => p.join(',');
  function draw() {
    let s = g.lines();
    if (result != null) {
      const A = q.pts.A, B = q.pts.B, C = q.pts.C; const cols = [BLUE, GREEN, ORANGE];
      const quads = [[B, A, q.ans[0], C], [A, q.ans[1], B, C], [A, B, q.ans[2], C]];
      quads.forEach((qd, i) => s += `<polygon points="${qd.map(p => g.P(...p).join(',')).join(' ')}" fill="none" stroke="${cols[i]}" stroke-width="2.5" stroke-dasharray="7,5"/>`);
    }
    sel.forEach(p => { const x = g.P(...p); const ok = q.ans.some(a => key(a) === key(p)); s += `<circle cx="${x[0]}" cy="${x[1]}" r="9" fill="${result == null ? ORANGE : (ok ? GREEN : RED)}"/>`; });
    if (result != null) q.ans.forEach(a => { if (!sel.some(p => key(p) === key(a))) { const x = g.P(...a); s += `<circle cx="${x[0]}" cy="${x[1]}" r="9" fill="none" stroke="${GREEN}" stroke-width="3"/>`; } });
    Object.entries(q.pts).forEach(([n, p]) => { const x = g.P(...p); s += `<circle cx="${x[0]}" cy="${x[1]}" r="7" fill="${BLACK}"/>` + T(x[0] + 14, x[1] - 8, n, 19, BLACK, 'start', true); });
    sv.innerHTML = s;
  }
  sv.addEventListener('pointerdown', e => {
    if (result != null) return;
    const t = g.near(svgPt(sv, e)); if (!t) return;
    if (Object.values(q.pts).some(p => key(p) === key(t))) return;
    const k = sel.findIndex(p => key(p) === key(t));
    if (k >= 0) sel.splice(k, 1); else sel.push(t);
    draw();
  });
  $('#gReset').onclick = () => { if (result == null) { sel = []; draw(); } };
  $('#gOk').onclick = () => {
    if (result != null) return;
    if (!sel.length) { toast('{点|てん}をタップしてね'); return; }
    const good = sel.filter(p => q.ans.some(a => key(a) === key(p))).length, bad = sel.length - good;
    const ok = good === q.ans.length && bad === 0; result = ok; draw();
    let msg = '';
    if (!ok) msg = bad ? '{平行四辺形|へいこうしへんけい}にならない{点|てん}がまじっているよ。{進|すす}み{方|かた}で{確|たし}かめよう。' : `あと${q.ans.length - good}つあるよ。どの2{点|てん}を{向|む}かい{合|あ}う{頂点|ちょうてん}にするか、3とおり{考|かんが}えよう。`;
    finish(ok, sel.map(key).join(' '), msg);
  };
  draw();
}
function finishQuiz() {
  const r = Qs.results; const ok = r.filter(x => x.ok).length;
  window.scrollTo(0, 0);
  const wrongPts = [...new Set(r.filter(x => !x.ok).map(x => DATA.quiz.find(q => q.id === x.id).pt))];
  app.innerHTML = `<h2>${R('けっか')}</h2><div class="score">${ok} / ${r.length}</div>
   <div class="stars">${'★'.repeat(r.length ? Math.round(ok / r.length * 3) : 0)}${'☆'.repeat(3 - (r.length ? Math.round(ok / r.length * 3) : 0))}</div>
   <p class="center">${R(!r.length ? '' : ok === r.length ? 'ぜんぶせいかい！すばらしい！' : 'まちがえたところを{見|み}なおそう。')}</p>
   ${wrongPts.length ? `<h3>${R('{見|み}なおしたいポイント')}</h3><div class="chips">${wrongPts.map(p => `<button onclick="openPoint(${p})">${p}. ${R(DATA.points[p - 1].title)}</button>`).join('')}</div>` : ''}
   <div class="menu"><button class="big b3" onclick="go('analysis')">${R('くわしいアドバイスを{見|み}る')}</button>
   <button class="big b2" onclick="go('quizMenu')">${R('ほかの{問題|もんだい}にチャレンジ')}</button></div>`;
}

/* ================= 分析 ================= */
function ptStatus(no) {
  const qs = DATA.quiz.filter(q => q.pt === no);
  const done = qs.filter(q => store.ans[q.id]); const ok = done.filter(q => store.ans[q.id].ok).length;
  if (!done.length) return { cls: 'none', mark: '－', label: 'まだ', ok, n: qs.length, done: 0 };
  if (done.length === qs.length && ok === qs.length) return { cls: 'good', mark: '◎', label: 'ばっちり', ok, n: qs.length, done: done.length };
  if (ok === 0) return { cls: 'bad', mark: '✕', label: '{苦手|にがて}', ok, n: qs.length, done: done.length };
  return { cls: 'mid', mark: '△', label: 'もう{少|すこ}し', ok, n: qs.length, done: done.length };
}
function weakPoints() { return DATA.points.filter(p => ['bad', 'mid'].includes(ptStatus(p.no).cls)).sort((a, b) => (ptStatus(a.no).cls === 'bad' ? 0 : 1) - (ptStatus(b.no).cls === 'bad' ? 0 : 1)); }
function secRate(sec) {
  const qs = DATA.quiz.filter(q => DATA.points[q.pt - 1].sec === sec && store.ans[q.id]);
  return qs.length ? Math.round(qs.filter(q => store.ans[q.id].ok).length / qs.length * 100) : null;
}
function wrongMsgs(no) { return DATA.quiz.filter(q => q.pt === no && store.ans[q.id] && !store.ans[q.id].ok && store.ans[q.id].msg).map(q => store.ans[q.id].msg); }
const EXPNAME = Object.fromEntries(EXPS.map(e => [e[0], e[1]]));
function analysis() {
  const answered = DATA.quiz.filter(q => store.ans[q.id]).length;
  const correct = DATA.quiz.filter(q => store.ans[q.id] && store.ans[q.id].ok).length;
  const weak = weakPoints();
  let overall;
  if (!answered) overall = 'まだ{問題|もんだい}をといていないよ。チャレンジ{問題|もんだい}をやってみよう。';
  else if (!weak.length && answered === DATA.quiz.length) overall = 'ぜんぶのポイントがばっちり！{体験|たいけん}のミッションにもチャレンジしよう。';
  else if (!weak.length) overall = 'といた{問題|もんだい}はばっちり。のこりの{問題|もんだい}にもチャレンジしよう。';
  else overall = `{苦手|にがて}なポイントが${weak.length}こあるよ。{下|した}の{説明|せつめい}を{読|よ}んで、{体験|たいけん}でたしかめてから、もう{一度|いちど}{問題|もんだい}をとこう。`;
  app.innerHTML = `${backBar('home', 'はじめへ')}<h2>${R('けっかとアドバイス')}${store.name ? `　<small>${esc(store.name)}</small>` : ''}</h2>
   <div class="summary"><div><span class="bignum">${correct}</span> / ${answered}<br><small>${R('せいかい / といた{数|かず}')}</small></div>
   <div class="bars">${[1, 2, 3, 4].map(sec => { const r = secRate(sec); return `<div class="bar"><span class="bl">${R(SECS[sec])}</span><span class="bt"><i style="width:${r || 0}%"></i></span><span class="bv">${r == null ? '－' : r + '%'}</span></div>`; }).join('')}</div></div>
   <p class="advice">${R(overall)}</p>
   <h3>${R('ポイントごとのけっか')}</h3>
   <table class="ptable wide"><tr><th>${R('ポイント')}</th><th>${R('せいかい')}</th><th>${R('はんてい')}</th></tr>
   ${DATA.points.map(p => { const st = ptStatus(p.no); return `<tr class="st-${st.cls}"><td>${p.no}. ${R(p.title)}</td><td>${st.done ? st.ok + ' / ' + st.n : '－'}</td><td><b>${st.mark}</b> ${R(st.label)}</td></tr>`; }).join('')}</table>
   ${weak.length ? `<h3>${R('{苦手|にがて}なポイントの{説明|せつめい}')}</h3>` + weak.map(p => {
      const ms = wrongMsgs(p.no);
      return `<div class="card"><div class="hd">${R('ポイント' + p.no + '　' + p.title)}</div><div class="bd">
        ${ms.length ? `<div class="mymiss"><b>${R('あなたのまちがい')}</b><ul>${ms.map(m => `<li>${R(m)}</li>`).join('')}</ul></div>` : ''}
        <div class="lab ng">✕ ${R('まちがいやすい')}</div><div>${R(p.ng)}</div>
        <div class="lab ok">○ ${R('{正|ただ}しくは')}</div><div>${R(p.ok)}</div>
        <div class="fig">${p.fig}</div>
        <div class="lab tip">★ ${R('たしかめよう')}</div><div>${R(p.tip)}</div>
        <div class="row"><button onclick="go('${p.exp}')">${R('{体験|たいけん}：' + EXPNAME[p.exp])}</button>
        <button class="sub" onclick='startQuiz(${JSON.stringify(DATA.quiz.filter(q => q.pt === p.no).map(q => q.id))})'>${R('この{問題|もんだい}をもう{一度|いちど}')}</button></div></div></div>`;
    }).join('') : ''}
   <h3>${R('{体験|たいけん}のミッション')}</h3>
   <div class="chips">${EXPS.map(([id, t]) => `<button onclick="go('${id}')">${R(t)}　★${Math.min(missionCount(id), MISSION_TOTAL[id])}/${MISSION_TOTAL[id]}</button>`).join('')}</div>
   <div class="menu"><button class="big b5" onclick="go('printView','report')">${R('けっかレポートを{印刷|いんさつ}')}</button>
   ${weak.length ? `<button class="big b4" onclick="go('printView','weak')">${R('{苦手|にがて}ポイントの{練習|れんしゅう}プリントを{印刷|いんさつ}')}</button>` : ''}</div>`;
}

/* ================= ポイント一覧・モーダル ================= */
function pointCard(p, close = false) {
  return `<div class="hd">${close ? '<button class="close" onclick="closeModal()">とじる</button>' : ''}${R('ポイント' + p.no + '　' + p.title)}</div><div class="bd">
   <div class="lab ng">✕ ${R('まちがいやすい')}</div><div>${R(p.ng)}</div>
   <div class="lab ok">○ ${R('{正|ただ}しくは')}</div><div>${R(p.ok)}</div>
   <div class="fig">${p.fig}</div>
   <div class="lab tip">★ ${R('たしかめよう')}</div><div>${R(p.tip)}</div>
   ${p.no === 11 ? diagTable(true) : ''}</div>`;
}
function diagTable(filled) {
  return `<table class="ptable dtable"><tr><th></th>${DATA.diag.cols.map(c => `<th>${R(c)}</th>`).join('')}</tr>
  ${DATA.diag.rows.map(([l, v]) => `<tr><td>${R(l)}</td>${v.map(x => `<td class="c">${filled ? (x ? '<b class="o">○</b>' : '－') : ''}</td>`).join('')}</tr>`).join('')}</table>`;
}
function openPoint(no) { $('#mcard').innerHTML = pointCard(DATA.points[no - 1], true); $('#modal').classList.add('show'); }
function closeModal() { $('#modal').classList.remove('show'); }
function pointsView() {
  let s = `${backBar('home', 'はじめへ')}<h2>${R('まちがえやすいポイント')}</h2><div class="chips">${DATA.points.map(p => `<a class="chip" href="#pt${p.no}">${p.no}</a>`).join('')}</div>`;
  let sec = 0;
  DATA.points.forEach(p => { if (p.sec !== sec) { sec = p.sec; s += `<h3>■ ${R(SECS[sec])}</h3>`; } s += `<div class="card" id="pt${p.no}">${pointCard(p)}<div class="bd"><button onclick="go('${p.exp}')">${R('{体験|たいけん}：' + EXPNAME[p.exp])}</button></div></div>`; });
  app.innerHTML = s;
}

/* ================= プリント ================= */
function printView(preset) {
  app.innerHTML = `${backBar('home', 'はじめへ')}<h2>${R('プリントを{印刷|いんさつ}')}</h2>
   <div class="printopts">
    <label><input type="radio" name="pk" value="practice"> ${R('{練習|れんしゅう}プリント')}</label>
    <label><input type="radio" name="pk" value="weak"> ${R('{苦手|にがて}ポイントの{練習|れんしゅう}プリント')}</label>
    <label><input type="radio" name="pk" value="summary"> ${R('まとめプリント(ポイント12)')}</label>
    <label><input type="radio" name="pk" value="report"> ${R('けっかレポート')}</label>
    <label><input type="radio" name="pk" value="record"> ${R('{体験|たいけん}きろくシート')}</label>
    <div class="sub-opts" id="secOpt">${R('はんい')}：<select id="sec"><option value="0">ぜんぶ</option>${[1, 2, 3, 4].map(s => `<option value="${s}">${plain(SECS[s])}</option>`).join('')}</select></div>
    <label class="ansopt"><input type="checkbox" id="withAns"> ${R('{答|こた}えを{入|い}れる({先生用|せんせいよう})')}</label>
   </div>
   <div class="row"><button id="doPrint" class="bigbtn">🖨 ${R('{印刷|いんさつ}する')}</button></div>
   <p class="small">${R('{下|した}が{印刷|いんさつ}されるプリントです。A4たてで{印刷|いんさつ}してください。')}</p>`;
  const sel = preset || 'practice';
  app.querySelector(`input[value="${sel}"]`).checked = true;
  const render = () => {
    const kind = app.querySelector('input[name=pk]:checked').value;
    const ans = $('#withAns').checked; const sec = +$('#sec').value;
    $('#secOpt').style.display = kind === 'practice' ? '' : 'none';
    printArea.innerHTML = buildPrint(kind, ans, sec); printArea.classList.add('show');
  };
  app.querySelectorAll('input,select').forEach(el => el.onchange = render);
  $('#doPrint').onclick = () => { render(); window.print(); };
  render();
  cleanup = () => { printArea.innerHTML = ''; printArea.classList.remove('show'); };
}
function sheetHead(title, sub = '') {
  return `<div class="ph"><div class="pt"><b>${R(title)}</b><br><small>${R('4{年|ねん} {算数|さんすう}「{垂直|すいちょく}・{平行|へいこう}と{四角形|しかくけい}」')}${sub ? '　' + R(sub) : ''}</small></div>
   <div class="pn">${R('4{年|ねん}　　{組|くみ}　　{番|ばん}')}<br>${R('{名前|なまえ}')} ${esc(store.name || '')}</div></div>`;
}
function staticGrid(q, ans) {
  const g = makeGrid(q.grid[0], q.grid[1], 32, 20, 20);
  let s = g.lines();
  if (q.type === 'gridline') {
    s += g.seg(q.seg[0], q.seg[1], BLACK, 3.5); const p0 = g.P(...q.seg[0]); s += T(p0[0] - 13, p0[1] + 6, '㋐', 16);
    if (ans) { const d = sub(q.seg[1], q.seg[0]); const v = q.mode === 'para' ? d : [-d[1], d[0]]; const [a, b] = g.fullLine(q.P, v); s += g.seg(a, b, RED, 2.5); }
    const pp = g.P(...q.P); s += `<circle cx="${pp[0]}" cy="${pp[1]}" r="5" fill="${BLACK}"/>` + T(pp[0] + 12, pp[1] - 8, 'P', 17, BLACK, 'start', true);
  } else {
    if (ans) { const { A, B, C } = q.pts; [[B, A, q.ans[0], C], [A, q.ans[1], B, C], [A, B, q.ans[2], C]].forEach(qd => s += `<polygon points="${qd.map(p => g.P(...p).join(',')).join(' ')}" fill="none" stroke="${RED}" stroke-width="2" stroke-dasharray="6,4"/>`); }
    Object.entries(q.pts).forEach(([n, p]) => { const x = g.P(...p); s += `<circle cx="${x[0]}" cy="${x[1]}" r="5" fill="${BLACK}"/>` + T(x[0] + 12, x[1] - 7, n, 17, BLACK, 'start', true); });
  }
  return `<svg viewBox="0 0 ${g.W} ${g.H}" style="width:${g.W * 0.25}mm">${s}</svg>`;
}
function printQuestion(q, no, ans) {
  let s = `<div class="pq"><div class="pqt"><b>${no}</b>　${R(q.q)}</div>`;
  if (q.fig) s += `<div class="pfig">${q.fig}</div>`;
  if (q.type === 'choice') {
    const short = q.ch.every(c => plain(c).length <= 2);
    const lab = i => short ? '' : '①②③④'[i] + ' ';
    s += `<div class="pch">${q.ch.map((c, i) => `<span class="${ans && i === q.ans ? 'pans' : ''}">${lab(i)}${R(c)}</span>`).join('')}</div>`;
    s += `<div class="pa">${R('{答|こた}え')}（ ${ans ? `<span class="red">${short ? R(q.ch[q.ans]) : '①②③④'[q.ans]}</span>` : '　　　'} ）</div>`;
  } else if (q.type === 'num') {
    s += `<div class="pa">${R('{答|こた}え')}（ ${ans ? `<span class="red">${q.ans}</span>` : '　　　　'} ）${q.unit}</div>`;
  } else {
    s += `<div class="pfig">${staticGrid(q, ans)}</div>`;
    if (q.type === 'gridpts') s += `<div class="pa">${R('{答|こた}え')}（ ${ans ? '<span class="red">3</span>' : '　　'} ）${R('つ')}</div>`;
  }
  if (ans) s += `<div class="pex">${R(q.ex)}</div>`;
  return s + '</div>';
}
function buildPrint(kind, ans, sec) {
  if (kind === 'practice' || kind === 'weak') {
    let qs = DATA.quiz;
    let title = '{練習|れんしゅう}プリント';
    if (kind === 'practice' && sec) { qs = qs.filter(q => DATA.points[q.pt - 1].sec === sec); title += '（' + SECS[sec] + '）'; }
    if (kind === 'weak') {
      const wp = weakPoints().map(p => p.no);
      title = '{苦手|にがて}ポイントの{練習|れんしゅう}プリント';
      if (!wp.length) return `<div class="sheet">${sheetHead(title)}<p>${R('{苦手|にがて}なポイントはまだありません。チャレンジ{問題|もんだい}をといてから{印刷|いんさつ}してください。')}</p></div>`;
      qs = qs.filter(q => wp.includes(q.pt));
    }
    let body = '';
    if (kind === 'weak') body += weakPoints().map(p => `<div class="pbox"><b>${R('ポイント' + p.no + '　' + p.title)}</b><br>${R(p.ok)}</div>`).join('');
    body += qs.map((q, i) => printQuestion(q, i + 1, ans)).join('');
    return `<div class="sheet">${sheetHead(title + (ans ? '【{答|こた}え】' : ''))}${body}</div>`;
  }
  if (kind === 'summary') {
    return `<div class="sheet">${sheetHead('まちがえやすいポイント12')}` + DATA.points.map(p => `<div class="pcard"><div class="pch2">${R('ポイント' + p.no + '　' + p.title)}</div><div class="pcb"><div class="pct">
      <div class="ng">✕ ${R('まちがいやすい')}</div><div>${R(p.ng)}</div><div class="ok">○ ${R('{正|ただ}しくは')}</div><div>${R(p.ok)}</div><div class="tip">★ ${R('たしかめよう')}</div><div>${R(p.tip)}</div></div><div class="pcf">${p.fig}</div></div></div>`).join('') + `<div class="pcard"><div class="pch2">${R('{対角線|たいかくせん}の{特|とく}ちょう')}</div>${diagTable(true)}</div></div>`;
  }
  if (kind === 'report') {
    const answered = DATA.quiz.filter(q => store.ans[q.id]).length, correct = DATA.quiz.filter(q => store.ans[q.id] && store.ans[q.id].ok).length;
    const weak = weakPoints();
    return `<div class="sheet">${sheetHead('けっかレポート', today())}
      <p>${R('といた{問題|もんだい}')}：${answered} / ${DATA.quiz.length}　${R('せいかい')}：${correct}</p>
      <table class="ptable wide"><tr><th>${R('まとまり')}</th><th>${R('せいかいりつ')}</th></tr>${[1, 2, 3, 4].map(s => `<tr><td>${R(SECS[s])}</td><td>${secRate(s) == null ? '－' : secRate(s) + '%'}</td></tr>`).join('')}</table>
      <table class="ptable wide"><tr><th>${R('ポイント')}</th><th>${R('せいかい')}</th><th>${R('はんてい')}</th></tr>${DATA.points.map(p => { const st = ptStatus(p.no); return `<tr><td>${p.no}. ${R(p.title)}</td><td>${st.done ? st.ok + ' / ' + st.n : '－'}</td><td>${st.mark} ${R(st.label)}</td></tr>`; }).join('')}</table>
      ${weak.length ? `<h4>${R('{見|み}なおすポイント')}</h4>` + weak.map(p => `<div class="pbox"><b>${R('ポイント' + p.no + '　' + p.title)}</b>${wrongMsgs(p.no).map(m => `<div>・${R(m)}</div>`).join('')}<div>○ ${R(p.ok)}</div></div>`).join('') : ''}
      <h4>${R('{体験|たいけん}のミッション')}</h4><p>${EXPS.map(([id, t]) => `${R(t)} ★${Math.min(missionCount(id), MISSION_TOTAL[id])}/${MISSION_TOTAL[id]}`).join('　')}</p>
      <h4>${R('ふりかえり(わかったこと・むずかしかったこと)')}</h4><div class="lines">${'<div></div>'.repeat(4)}</div>
      <h4>${R('{先生|せんせい}から')}</h4><div class="lines">${'<div></div>'.repeat(2)}</div></div>`;
  }
  if (kind === 'record') {
    const g = makeGrid(12, 7, 26, 12, 12); const grid = `<svg viewBox="0 0 ${g.W} ${g.H}" style="width:${g.W * 0.27}mm">${g.lines()}</svg>`;
    return `<div class="sheet">${sheetHead('{体験|たいけん}きろくシート')}
      <div class="pbox"><b>1　${R('{交|まじ}わり{方|かた}たんけん')}</b><br>${R('{垂直|すいちょく}になったとき、{平行|へいこう}になったときの{図|ず}をかこう。')}<div class="two-grid">${grid}${grid}</div>
        ${R('わかったこと')}<div class="lines"><div></div><div></div></div></div>
      <div class="pbox"><b>2　${R('{平行|へいこう}な{直線|ちょくせん}と{角|かく}')}</b><br>${R('㋑をかたむけると、{角|かく}の{大|おお}きさはどうなったかな。')}<div class="lines"><div></div><div></div></div></div>
      <div class="pbox"><b>3　${R('{四角形|しかくけい}メーカー')}</b><br>${R('つくった{四角形|しかくけい}をかいて、{名前|なまえ}とわけを{書|か}こう。')}<div class="two-grid">${grid}${grid}</div>
        <table class="ptable wide"><tr><th>${R('{名前|なまえ}')}</th><th>${R('{平行|へいこう}な{辺|へん}の{組|くみ}')}</th><th>${R('{気|き}づいたこと')}</th></tr><tr><td class="tall"></td><td></td><td></td></tr><tr><td class="tall"></td><td></td><td></td></tr></table></div>
      <div class="pbox"><b>4　${R('{対角線|たいかくせん}から{四角形|しかくけい}')}</b><br>${R('いつでもあてはまるものに○を{書|か}こう。')}${diagTable(false)}</div></div>`;
  }
  return '';
}

/* ================= 先生へ ================= */
function teacher() {
  app.innerHTML = `${backBar('home', 'はじめへ')}<h2>${R('{先生|せんせい}へ')}</h2>
  <div class="card"><div class="bd">
   <p><b>構成</b>：①体験（6種・ミッション付き）→ ②チャレンジ問題（${DATA.quiz.length}問・12のつまずきポイントに2問ずつ対応）→ ③けっかとアドバイス（ポイント別の判定と、誤答に応じた解説）→ ④⑤プリント。</p>
   <p><b>分析のしくみ</b>：各問題は「まちがえやすいポイント1〜12」のどれかに対応しています。選んだ誤答ごとに理由を記録し、アドバイス画面とけっかレポートに表示します。判定は ◎（2問とも正解）・△（一部正解）・✕（正解なし）です。</p>
   <p><b>プリント</b>：練習プリント（範囲選択・答え付き可）、苦手ポイントの練習プリント（その端末の解答状況から自動作成）、まとめプリント、けっかレポート、体験きろくシートを印刷できます。印刷はA4たて、倍率100%を推奨します。</p>
   <p><b>記録</b>：解答とミッションの記録は、この端末のブラウザ（localStorage）にだけ保存されます。サーバーには送信しません。複数の児童で1台を使う場合は、交代のときに記録を消してください。</p>
   <p><b>教科書との対応</b>：東京書籍 4年「垂直・平行と四角形」p.15〜34。</p>
   <div class="row"><button class="danger" onclick="if(confirm('この端末の記録をすべて消しますか？')){localStorage.removeItem('${KEY}');store={name:'',ans:{},missions:{},e3:0};save();go('home');}">記録をすべて消す</button></div>
  </div></div>`;
}

/* ================= 起動 ================= */
$('#rubyBtn').onclick = () => setRuby(document.body.classList.contains('noruby'));
$('#homeBtn').onclick = () => go('home');
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
setRuby(store.ruby !== false);
go('home');
