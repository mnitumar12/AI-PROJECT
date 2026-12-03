(() => {
 window.QALQAN_CHECK_URL = function(input,lang="kk"){
  const words={kk:{invalid:"Сілтеме форматы дұрыс емес. Толық URL енгіз (мысалы, https://example.com).",suspicious:"Құрылымында күмәнді белгілер бар",caution:"Қосымша тексеру қажет",ok:"Айқын құрылымдық белгі табылмады",https:"HTTPS қосылымы бар, бірақ бұл сайттың сенімді екенін дәлелдемейді.",http:"HTTP қолданылған. Құпия деректерді енгізбе.",ip:"Домен орнына IP-мекенжай қолданылған.",ats:"URL ішінде @ таңбасы бар — нақты доменді шатастыруы мүмкін.",long:"Сілтеме өте ұзын.",sub:"Көп деңгейлі субдомен бар.",puny:"Халықаралық домен (punycode) қолданылған болуы мүмкін.",short:"Қысқартылған сілтеме нақты бағытты жасыруы мүмкін.",advice:"Сілтемені ашпа. Ұйымның ресми сайтын өзің теріп кір немесе ресми қосымшасын пайдалан."},
  ru:{invalid:"Неверный формат ссылки. Введи полный URL (например, https://example.com).",suspicious:"В структуре есть подозрительные признаки",caution:"Требуется дополнительная проверка",ok:"Явных структурных признаков не найдено",https:"Используется HTTPS, но это не доказывает надёжность сайта.",http:"Используется HTTP. Не вводи конфиденциальные данные.",ip:"Вместо домена используется IP-адрес.",ats:"В URL есть символ @ — он может вводить в заблуждение относительно домена.",long:"Ссылка очень длинная.",sub:"Обнаружено много уровней поддоменов.",puny:"Возможно, используется международный домен в punycode.",short:"Сокращённая ссылка может скрывать конечный адрес.",advice:"Не открывай ссылку. Введи официальный адрес организации вручную или используй официальное приложение."},
  en:{invalid:"Invalid URL format. Enter a full URL (for example, https://example.com).",suspicious:"Suspicious structural indicators found",caution:"Further verification is needed",ok:"No obvious structural indicators found",https:"HTTPS is used, but this does not prove the site is trustworthy.",http:"HTTP is used. Do not enter sensitive information.",ip:"An IP address is used instead of a domain.",ats:"The URL contains @, which can obscure the actual host.",long:"The URL is unusually long.",sub:"Many subdomain levels were detected.",puny:"The domain may use internationalized punycode.",short:"A shortened URL may hide its final destination.",advice:"Do not open the link. Type the organization's official address yourself or use its official app."}};
  const t=words[lang]||words.kk;let url;
  try{url=new URL(/^https?:\/\//i.test(input.trim())?input.trim():"https://"+input.trim());if(!url.hostname||!url.hostname.includes("."))throw Error();}catch(e){return {invalid:true,message:t.invalid};}
  const host=url.hostname.toLowerCase(),flags=[];
  if(url.protocol==="http:")flags.push(t.http);
  if(/^(\d{1,3}\.){3}\d{1,3}$/.test(host))flags.push(t.ip);
  if(input.includes("@"))flags.push(t.ats);
  if(input.length>120)flags.push(t.long);
  if(host.split(".").length>4)flags.push(t.sub);
  if(host.includes("xn--"))flags.push(t.puny);
  if(/bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly/i.test(host))flags.push(t.short);
  return {invalid:false,level:flags.length>=2?"high":flags.length===1?"medium":"low",host,protocol:url.protocol,flags,https:url.protocol==="https:"?t.https:"",advice:t.advice,summary:flags.length?t.suspicious:t.ok};
 };
})();