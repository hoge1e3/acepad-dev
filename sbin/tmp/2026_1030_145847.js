#!run
import {Counter} from "@hoge1e3/counter";
export async function main(){
  const prefs=[
  { "code": "01", "name": "北海道", "kana": "ホッカイドウ", "en": "Hokkaido" },
  { "code": "02", "name": "青森県", "kana": "アオモリケン", "en": "Aomori" },
  { "code": "03", "name": "岩手県", "kana": "イワテケン", "en": "Iwate" },
  { "code": "04", "name": "宮城県", "kana": "ミヤギケン", "en": "Miyagi" },
  { "code": "05", "name": "秋田県", "kana": "アキタケン", "en": "Akita" },
  { "code": "06", "name": "山形県", "kana": "ヤマガタケン", "en": "Yamagata" },
  { "code": "07", "name": "福島県", "kana": "フクシマケン", "en": "Fukushima" },
  { "code": "08", "name": "茨城県", "kana": "イバラキケン", "en": "Ibaraki" },
  { "code": "09", "name": "栃木県", "kana": "トチギケン", "en": "Tochigi" },
  { "code": "10", "name": "群馬県", "kana": "グンマケン", "en": "Gunma" },
  { "code": "11", "name": "埼玉県", "kana": "サイタマケン", "en": "Saitama" },
  { "code": "12", "name": "千葉県", "kana": "チバケン", "en": "Chiba" },
  { "code": "13", "name": "東京都", "kana": "トウキョウト", "en": "Tokyo" },
  { "code": "14", "name": "神奈川県", "kana": "カナガワケン", "en": "Kanagawa" },
  { "code": "15", "name": "新潟県", "kana": "ニイガタケン", "en": "Niigata" },
  { "code": "16", "name": "富山県", "kana": "トヤマケン", "en": "Toyama" },
  { "code": "17", "name": "石川県", "kana": "イシカワケン", "en": "Ishikawa" },
  { "code": "18", "name": "福井県", "kana": "フクイケン", "en": "Fukui" },
  { "code": "19", "name": "山梨県", "kana": "ヤマナシケン", "en": "Yamanashi" },
  { "code": "20", "name": "長野県", "kana": "ナガノケン", "en": "Nagano" },
  { "code": "21", "name": "岐阜県", "kana": "ギフケン", "en": "Gifu" },
  { "code": "22", "name": "静岡県", "kana": "シズオカケン", "en": "Shizuoka" },
  { "code": "23", "name": "愛知県", "kana": "アイチケン", "en": "Aichi" },
  { "code": "24", "name": "三重県", "kana": "ミエケン", "en": "Mie" },
  { "code": "25", "name": "滋賀県", "kana": "シガケン", "en": "Shiga" },
  { "code": "26", "name": "京都府", "kana": "キョウトフ", "en": "Kyoto" },
  { "code": "27", "name": "大阪府", "kana": "オオサカフ", "en": "Osaka" },
  { "code": "28", "name": "兵庫県", "kana": "ヒョウゴケン", "en": "Hyogo" },
  { "code": "29", "name": "奈良県", "kana": "ナラケン", "en": "Nara" },
  { "code": "30", "name": "和歌山県", "kana": "ワカヤマケン", "en": "Wakayama" },
  { "code": "31", "name": "鳥取県", "kana": "トットリケン", "en": "Tottori" },
  { "code": "32", "name": "島根県", "kana": "シマネケン", "en": "Shimane" },
  { "code": "33", "name": "岡山県", "kana": "オカヤマケン", "en": "Okayama" },
  { "code": "34", "name": "広島県", "kana": "ヒロシマケン", "en": "Hiroshima" },
  { "code": "35", "name": "山口県", "kana": "ヤマグチケン", "en": "Yamaguchi" },
  { "code": "36", "name": "徳島県", "kana": "トクシマケン", "en": "Tokushima" },
  { "code": "37", "name": "香川県", "kana": "カガワケン", "en": "Kagawa" },
  { "code": "38", "name": "愛媛県", "kana": "エヒメケン", "en": "Ehime" },
  { "code": "39", "name": "高知県", "kana": "コウチケン", "en": "Kochi" },
  { "code": "40", "name": "福岡県", "kana": "フクオカケン", "en": "Fukuoka" },
  { "code": "41", "name": "佐賀県", "kana": "サガケン", "en": "Saga" },
  { "code": "42", "name": "長崎県", "kana": "ナガサキケン", "en": "Nagasaki" },
  { "code": "43", "name": "熊本県", "kana": "クマモトケン", "en": "Kumamoto" },
  { "code": "44", "name": "大分県", "kana": "オオイタケン", "en": "Oita" },
  { "code": "45", "name": "宮崎県", "kana": "ミヤザキケン", "en": "Miyazaki" },
  { "code": "46", "name": "鹿児島県", "kana": "カゴシマケン", "en": "Kagoshima" },
  { "code": "47", "name": "沖縄県", "kana": "オキナワケン", "en": "Okinawa" }
].map(({name},i)=>
name.substring(0,
name.length-(i==0?0:1)))
  const c=new Counter();
  for(let p of prefs)
  for(let ch of p.split(""))
  c.add(ch);
  for(let [k,v] of c.descend()){
    if(v==1)break;
    this.echo(k,v);
    this.echo(...prefs.filter(
      (p)=>p.includes(k)));
  }
  this.echo(...
  prefs.filter(
    (p)=>
    p.split("").every(
      (ch)=>c.get(ch)==1)
    ));
  return c;
}