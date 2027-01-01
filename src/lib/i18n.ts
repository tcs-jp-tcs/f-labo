import { GARAGE_NAME } from "@/lib/siteConfig";

/**
 * サイト自身の言葉の翻訳。キーは日本語の文。
 * ここにある4言語は Google 翻訳を使わないので、部品が止まっても表示が崩れない。
 * それ以外の言語と、記事の本文などデータベースの日本語は LangProvider が Google 翻訳に渡す。
 */
export type OwnLang = "ja" | "en" | "pt" | "es";
export const OWN_LANGS: readonly string[] = ["ja", "en", "pt", "es"];
export const isOwnLang = (l: string): l is OwnLang => OWN_LANGS.includes(l);

const D: Record<string, readonly [en: string, pt: string, es: string]> = {
  // ボタン・共通
  ページが見つかりません: ["Page not found", "Página não encontrada", "Página no encontrada"],
  ホーム: ["Home", "Início", "Inicio"],
  ニュース: ["News", "Notícias", "Noticias"],
  レース: ["Races", "Corridas", "Carreras"],
  順位: ["Standings", "Classificação", "Clasificación"],
  カレンダー: ["Calendar", "Calendário", "Calendario"],
  結果: ["Results", "Resultados", "Resultados"],
  コース: ["Circuits", "Circuitos", "Circuitos"],
  メニュー: ["Menu", "Menu", "Menú"],
  もどる: ["Back", "Voltar", "Volver"],
  全画面: ["Full screen", "Tela cheia", "Pantalla completa"],
  閉じる: ["Close", "Fechar", "Cerrar"],
  [GARAGE_NAME.ja]: [GARAGE_NAME.en, GARAGE_NAME.pt, GARAGE_NAME.es],
  サーキット図鑑: ["Circuit guide", "Guia de circuitos", "Guía de circuitos"],
  // 言語と時間
  言語を選ぶ: ["Choose a language", "Escolha o idioma", "Elige un idioma"],
  時間を選ぶ: ["Choose your time zone", "Escolha o fuso horário", "Elige tu zona horaria"],
  "109の言語から探す": ["Search 109 languages", "Buscar em 109 idiomas", "Buscar en 109 idiomas"],
  国や都市で探す: ["Search a city or region", "Buscar cidade ou região", "Buscar ciudad o región"],
  この端末に合わせる: ["Same as this device", "Igual a este aparelho", "Igual que este dispositivo"],
  見つかりません: ["No results", "Nada encontrado", "Sin resultados"],
  "ホーム画面から開いたときは、4つの言語だけ選べます。ほかの言語はブラウザで開いてください。": [
    "From the home-screen app you can use four languages. Open the site in your browser for the others.",
    "No app da tela inicial há quatro idiomas. Para os outros, abra o site no navegador.",
    "En la app de inicio hay cuatro idiomas. Para los demás, abre el sitio en el navegador.",
  ],
  あなたの端末の言語で開きました: [
    "Opened in your device's language",
    "Aberto no idioma do seu aparelho",
    "Abierto en el idioma de tu dispositivo",
  ],
  // ホーム
  トップニュース: ["Top story", "Destaque", "Destacado"],
  ニュースをもっと見る: ["More news", "Mais notícias", "Más noticias"],
  次はこれ: ["Up next", "A seguir", "Lo próximo"],
  今日: ["Today", "Hoje", "Hoy"],
  "バーレーン 開幕前テスト": ["Bahrain pre-season test", "Teste de pré-temporada, Bahrein", "Test de pretemporada, Baréin"],
  "開幕 金曜フリー走行1": ["Season opener: Friday FP1", "Abertura: TL1 na sexta", "Inicio: Libres 1 el viernes"],
  開幕まで: ["Season starts", "Abertura", "Inicio"],
  フリー走行1まで: ["First practice", "Treino livre 1", "Libres 1"],
  開幕戦の決勝: ["Opening race", "Primeira corrida", "Primera carrera"],
  "2027年カレンダー": ["2027 calendar", "Calendário 2027", "Calendario 2027"],
  "全24戦のカレンダーを見る": ["See all 24 races", "Ver as 24 corridas", "Ver las 24 carreras"],
  新車発表の予定: ["Car launches", "Lançamentos dos carros", "Presentaciones de los coches"],
  新車発表: ["Car launch", "Lançamento do carro", "Presentación del coche"],
  開幕前テスト: ["Pre-season test", "Teste de pré-temporada", "Test de pretemporada"],
  "合同発表会（ミラノ）": ["Joint launch, Milan", "Evento conjunto, Milão", "Evento conjunto, Milán"],
  ミラノで合同: ["Together in Milan", "Juntas em Milão", "Juntos en Milán"],
  全11チーム: ["All 11 teams", "As 11 equipes", "Los 11 equipos"],
  発表済み: ["Launched", "Lançado", "Presentado"],
  "ほかの8チームは、単独の発表日がまだ決まっていません。発表の日は、現地の日付です。": [
    "The other 8 teams have not set their own launch dates yet. Launch dates are local.",
    "As outras 8 equipes ainda não têm data própria. As datas são locais.",
    "Los otros 8 equipos aún no tienen fecha propia. Las fechas son locales.",
  ],
  チームとドライバーを覗く: ["Look inside the teams", "Conheça equipes e pilotos", "Conoce equipos y pilotos"],
  "コース図で、全コースを見る": ["Track maps of every circuit", "Mapas de todos os circuitos", "Mapas de todos los circuitos"],
  "2026年の振り返り": ["2026 in review", "Retrospectiva 2026", "Resumen de 2026"],
  "最終戦、残り2周の逆転劇": ["A lead change with two laps left", "Virada a duas voltas do fim", "Remontada a dos vueltas del final"],
  今週末: ["This weekend", "Neste fim de semana", "Este fin de semana"],
  "2027年のF1を、自分の国の時間で": [
    "The 2027 F1 season, in your own time zone",
    "A temporada 2027 da F1 no seu fuso horário",
    "La temporada 2027 de F1 en tu hora local",
  ],
  開幕戦: ["Season opener", "Abertura da temporada", "Primera cita"],
  "最新ニュース（日本語）": ["Latest news", "Últimas notícias", "Últimas noticias"],
  地球のボタンで好きな言語に訳せます: [
    "Written in Japanese, machine-translated for you",
    "Escrito em japonês, com tradução automática",
    "Escrito en japonés, con traducción automática",
  ],
  // レース
  "2027年": ["2027", "2027", "2027"],
  次のレース: ["Next race", "Próxima corrida", "Próxima carrera"],
  押すとコースへ: ["Tap for the track", "Toque para ver a pista", "Toca para ver la pista"],
  決勝: ["Race", "Corrida", "Carrera"],
  スプリント: ["Sprint", "Sprint", "Sprint"],
  スプリント予選: ["Sprint Qualifying", "Classificação Sprint", "Clasificación Sprint"],
  予選: ["Qualifying", "Classificação", "Clasificación"],
  フリー走行1: ["Practice 1", "Treino livre 1", "Libres 1"],
  フリー走行2: ["Practice 2", "Treino livre 2", "Libres 2"],
  フリー走行3: ["Practice 3", "Treino livre 3", "Libres 3"],
  走行1: ["FP1", "TL1", "FP1"],
  放送予定: ["TV in Japan", "TV no Japão", "TV en Japón"],
  秒: ["sec", "s", "s"],
  分: ["min", "min", "min"],
  時間: ["hrs", "h", "h"],
  日: ["days", "dias", "días"],
  いま走行中: ["On track now", "Na pista agora", "En pista ahora"],
  ほかのレースの結果: ["More results", "Mais resultados", "Más resultados"],
  まだ結果がありません: ["No results yet", "Ainda sem resultados", "Aún sin resultados"],
  レビューを読む: ["Read the review", "Ler a análise", "Leer el análisis"],
  // 順位
  ドライバー: ["Drivers", "Pilotos", "Pilotos"],
  チーム: ["Teams", "Equipes", "Equipos"],
  年間王者: ["Champion", "Campeão", "Campeón"],
  点: ["pts", "pts", "pts"],
  // 図鑑
  "2027年は開催がないコース": ["Not on the 2027 calendar", "Fora do calendário 2027", "Fuera del calendario 2027"],
  "2027年のカレンダーにはありません": ["Not on the 2027 calendar", "Fora do calendário 2027", "Fuera del calendario 2027"],
  "2027年の開催順": ["In 2027 calendar order", "Na ordem de 2027", "En el orden de 2027"],
  仮の図: ["temporary", "provisório", "provisional"],
  "仮の図（コースの形だけ）。動くコース図は準備中": [
    "Temporary map, outline only. Moving map coming soon.",
    "Mapa provisório, só o traçado. Mapa animado em breve.",
    "Mapa provisional, solo el trazado. Pronto habrá mapa animado.",
  ],
  動くコース図は準備中: ["Moving map coming soon", "Mapa animado em breve", "Pronto habrá mapa animado"],
  "くわしいコース図（区間・高低差）": [
    "Detailed map (sectors, elevation)",
    "Mapa detalhado (setores, altitude)",
    "Mapa detallado (sectores, altitud)",
  ],
  週末の予定: ["Weekend schedule", "Programação", "Horarios"],
  "1周": ["Lap", "Volta", "Vuelta"],
  コーナー: ["Corners", "Curvas", "Curvas"],
  決勝の周回: ["Race laps", "Voltas", "Vueltas"],
  初めてのF1: ["First F1 race", "Primeira corrida de F1", "Primera carrera de F1"],
  決勝の距離: ["Race distance", "Distância", "Distancia"],
  高低差: ["Elevation change", "Desnível", "Desnivel"],
  最高速度: ["Top speed", "Velocidade máxima", "Velocidad máxima"],
  平均速度: ["Average speed", "Velocidade média", "Velocidad media"],
  予選の最速記録: ["Qualifying record", "Recorde da classificação", "Récord de clasificación"],
  決勝の最速ラップ記録: ["Race lap record", "Recorde de volta", "Récord de vuelta"],
  最近の優勝者: ["Recent winners", "Vencedores recentes", "Ganadores recientes"],
  "コーナー数やコースの解説は、これから入れます。": [
    "Corner count and track notes will be added here.",
    "Em breve: número de curvas e notas da pista.",
    "Pronto: número de curvas y notas del circuito.",
  ],
  // ミュージアム
  "ミュージアム": [
    "Museum",
    "Museu",
    "Museo",
  ],
  "往年の名車を3Dで回して見る": [
    "Spin classic F1 cars in 3D",
    "Gire carros clássicos de F1 em 3D",
    "Gira coches clásicos de F1 en 3D",
  ],
  "往年の名車はミュージアムへ": [
    "Classic cars: visit the museum",
    "Carros clássicos: visite o museu",
    "Coches clásicos: visita el museo",
  ],
  "往年の名車を3Dで": [
    "Classic cars in 3D",
    "Clássicos em 3D",
    "Clásicos en 3D",
  ],
  "往年の名車": [
    "Classic car",
    "Carro clássico",
    "Coche clásico",
  ],
  "車を押すと、大きく出てきます。": [
    "Tap a car to bring it up close.",
    "Toque em um carro para vê-lo de perto.",
    "Toca un coche para verlo de cerca.",
  ],
  "3Dを用意しています": [
    "Getting the 3D ready",
    "Preparando o 3D",
    "Preparando el 3D",
  ],
  "なぞると回ります。Fラボの手作り3Dで、チームやF1の公式のものではありません。": [
    "Drag to rotate. Hand-made 3D by F-LABO, not an official team or F1 product.",
    "Arraste para girar. 3D feito à mão pela F-LABO, não é um produto oficial das equipes nem da F1.",
    "Arrastra para girar. 3D hecho a mano por F-LABO; no es un producto oficial de los equipos ni de la F1.",
  ],
  "この車のこと": [
    "About this car",
    "Sobre este carro",
    "Sobre este coche",
  ],
  "カーナンバー": [
    "Car number",
    "Número",
    "Número",
  ],
  パワーユニット: ["Power unit", "Unidade de potência", "Unidad de potencia"],
  "排気量": [
    "Displacement",
    "Cilindrada",
    "Cilindrada",
  ],
  "この車の優勝": [
    "Wins with this car",
    "Vitórias deste carro",
    "Victorias de este coche",
  ],
  パワーユニットの形: ["Power unit layout", "Configuração", "Configuración"],
  V型10気筒: ["V10", "V10", "V10"],
  V型12気筒: ["V12", "V12", "V12"],
  V型6気筒ターボ: ["V6 turbo", "V6 turbo", "V6 turbo"],
  馬力: ["Power", "Potência", "Potencia"],
  変速機: ["Gearbox", "Câmbio", "Caja de cambios"],
  "6速マニュアル": ["6-speed manual", "Manual, 6 marchas", "Manual, 6 marchas"],
  "6速セミオートマ": ["6-speed semi-automatic", "Semiautomático, 6 marchas", "Semiautomática, 6 marchas"],
  "7速セミオートマ": ["7-speed semi-automatic", "Semiautomático, 7 marchas", "Semiautomática, 7 marchas"],
  "8速セミオートマ": ["8-speed semi-automatic", "Semiautomático, 8 marchas", "Semiautomática, 8 marchas"],
  コンストラクターランキング: ["Constructors' standings", "Classificação de construtores", "Clasificación de constructores"],
  ドライバーと成績: ["Drivers and results", "Pilotos e resultados", "Pilotos y resultados"],
  ドライバーズランキング: ["Drivers' standings", "Classificação de pilotos", "Clasificación de pilotos"],
  表彰台: ["Podiums", "Pódios", "Podios"],
  ポール: ["Poles", "Poles", "Poles"],
  ポイント: ["Points", "Pontos", "Puntos"],
  全レースの結果: ["Race by race", "Todas as corridas", "Todas las carreras"],
  リタイア: ["Ret.", "Aband.", "Aband."],
  失格: ["DSQ", "Desc.", "Desc."],
  "PPはポールポジション（予選1位でのスタート）。": [
    "PP = pole position.",
    "PP = pole position.",
    "PP = pole position.",
  ],
  "この年のドライバーのポイントは、良い成績の11戦ぶんだけを数えるきまりでした。": [
    "That year, only a driver's best 11 results counted for points.",
    "Naquele ano, só os 11 melhores resultados de cada piloto contavam pontos.",
    "Ese año solo contaban los 11 mejores resultados de cada piloto.",
  ],
  "鈴鹿のシケインで、プロストと接触": [
    "Collided with Prost at the Suzuka chicane",
    "Bateu com Prost na chicane de Suzuka",
    "Chocó con Prost en la chicane de Suzuka",
  ],
  "セナが2度目の王者になった車": [
    "The car of Senna's second title",
    "O carro do segundo título de Senna",
    "El coche del segundo título de Senna",
  ],
  "マンセルを初めての王者にした車": [
    "The car that made Mansell champion for the first time",
    "O carro que deu a Mansell seu primeiro título",
    "El coche que dio a Mansell su primer título",
  ],
  "コンピューターで車の高さを保つ「アクティブサスペンション」を積んだ車。16戦10勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。": [
    "It carried active suspension, a computer-controlled system that keeps the car at the right height. It won 10 of 16 races and took both the drivers' and constructors' titles.",
    "Tinha suspensão ativa, um sistema controlado por computador que mantém o carro na altura certa. Venceu 10 das 16 corridas e conquistou os títulos de pilotos e de construtores.",
    "Llevaba suspensión activa, un sistema controlado por ordenador que mantiene el coche a la altura correcta. Ganó 10 de las 16 carreras y logró los títulos de pilotos y de constructores.",
  ],
  "マンセルはこの車で9勝。1シーズンに9勝したのは、F1で初めてでした。5戦を残した第11戦ハンガリーで、初めてのチャンピオンを決めました。": [
    "Mansell won nine races in it, the first driver to win nine in one F1 season. He clinched his first title at round 11 in Hungary with five races to spare.",
    "Mansell venceu nove corridas com ele, o primeiro piloto a vencer nove em uma temporada da F1. Garantiu seu primeiro título na 11ª etapa, na Hungria, com cinco corridas de antecedência.",
    "Mansell ganó nueve carreras con él, el primer piloto en lograr nueve en una temporada de F1. Aseguró su primer título en la 11.ª cita, en Hungría, con cinco carreras de antelación.",
  ],
  "シューマッハが2年続けて王者になった車": [
    "The car of Schumacher's second straight title",
    "O carro do segundo título seguido de Schumacher",
    "El coche del segundo título seguido de Schumacher",
  ],
  "チャンピオンの1番をつけたシューマッハが9勝、チームメートのハーバートが2勝。17戦11勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。": [
    "Schumacher, carrying the champion's number 1, won nine races and his teammate Herbert won two. With 11 wins from 17 races, it took both the drivers' and constructors' titles.",
    "Schumacher, com o número 1 de campeão, venceu nove corridas, e seu companheiro Herbert venceu duas. Com 11 vitórias em 17 corridas, conquistou os títulos de pilotos e de construtores.",
    "Schumacher, con el número 1 de campeón, ganó nueve carreras y su compañero Herbert ganó dos. Con 11 victorias en 17 carreras, logró los títulos de pilotos y de constructores.",
  ],
  "展示しているのは、1995年イギリスGPの姿です。": [
    "The car shown here is as it raced at the 1995 British Grand Prix.",
    "O carro exposto está como correu no GP da Grã-Bretanha de 1995.",
    "El coche expuesto está como corrió en el GP de Gran Bretaña de 1995.",
  ],
  "22戦21勝。F1の勝率の新記録を作った車": [
    "21 wins from 22 races, a record F1 win rate",
    "21 vitórias em 22 corridas, aproveitamento recorde na F1",
    "21 victorias en 22 carreras, récord de porcentaje de victorias en la F1",
  ],
  "2023年の22戦で21勝。勝率は95%をこえ、1988年にマクラーレンMP4/4が作った記録（16戦15勝）を抜いて、1シーズンのF1新記録になりました。勝てなかったのは第15戦シンガポールだけです。": [
    "It won 21 of the 22 races in 2023. That win rate of over 95% set a new F1 single-season record, beating the 1988 McLaren MP4/4 (15 wins from 16). Its only defeat came at round 15 in Singapore.",
    "Venceu 21 das 22 corridas de 2023. O aproveitamento de mais de 95% bateu o recorde de uma temporada da F1, que era do McLaren MP4/4 de 1988 (15 vitórias em 16). A única derrota foi na 15ª etapa, em Singapura.",
    "Ganó 21 de las 22 carreras de 2023. Con más del 95% de victorias, batió el récord de una temporada de la F1, que tenía el McLaren MP4/4 de 1988 (15 victorias en 16). Su única derrota fue en la 15.ª cita, en Singapur.",
  ],
  "フェルスタッペンはこの車で、1シーズン最多の19勝。マイアミからイタリアまでの10連勝も新記録でした。チームメートのペレスが2勝しています。": [
    "Verstappen won 19 races in this car, the most in a single season. His 10 wins in a row from Miami to Italy were also a record. His teammate Pérez won two.",
    "Verstappen venceu 19 corridas com este carro, recorde em uma temporada. As 10 vitórias seguidas, de Miami à Itália, também foram recorde. Seu companheiro de equipe, Pérez, venceu duas.",
    "Verstappen ganó 19 carreras con este coche, récord en una temporada. Sus 10 victorias seguidas, de Miami a Italia, también fueron récord. Su compañero de equipo, Pérez, ganó dos.",
  ],
  "展示しているのは、2023年オーストリアGPの姿です。": [
    "The car shown here is as it raced at the 2023 Austrian Grand Prix.",
    "O carro exposto está como correu no GP da Áustria de 2023.",
    "El coche expuesto está como corrió en el GP de Austria de 2023.",
  ],
  "フェラーリに移ったプロストの赤い1番": [
    "Prost's red number 1 after his move to Ferrari",
    "O número 1 vermelho de Prost na Ferrari",
    "El número 1 rojo de Prost en Ferrari",
  ],
  "1989年は、ターボが禁止されて自然吸気エンジンだけになった最初の年。MP4/5は16戦10勝で、ドライバーとコンストラクターズの両方のタイトルを取りました。": [
    "1989 was the first season after turbo engines were banned. The MP4/5 won 10 of 16 races and took both the drivers' and constructors' titles.",
    "1989 foi a primeira temporada depois da proibição dos motores turbo. O MP4/5 venceu 10 das 16 corridas e conquistou os títulos de pilotos e de construtores.",
    "1989 fue la primera temporada tras la prohibición de los motores turbo. El MP4/5 ganó 10 de las 16 carreras y logró los títulos de pilotos y de constructores.",
  ],
  "セナはこの車で6勝。鈴鹿では終盤のシケインでプロストと接触し、コースに戻って1位でゴールしましたが、失格になりました。": [
    "Senna won six races in it. At Suzuka he collided with Prost at the chicane late in the race, rejoined and finished first, but was disqualified.",
    "Senna venceu seis corridas com ele. Em Suzuka, bateu com Prost na chicane no fim da prova, voltou à pista e chegou em primeiro, mas foi desclassificado.",
    "Senna ganó seis carreras con él. En Suzuka chocó con Prost en la chicane al final de la carrera, volvió a la pista y llegó primero, pero fue descalificado.",
  ],
  "前の年のMP4/5を進化させた車。セナとベルガーが乗り、16戦6勝でコンストラクターズタイトルを守りました。": [
    "An evolution of the 1989 MP4/5. Driven by Senna and Berger, it won 6 of 16 races and kept the constructors' title at McLaren.",
    "Uma evolução do MP4/5 de 1989. Com Senna e Berger, venceu 6 das 16 corridas e manteve o título de construtores na McLaren.",
    "Una evolución del MP4/5 de 1989. Con Senna y Berger, ganó 6 de las 16 carreras y McLaren conservó el título de constructores.",
  ],
  "鈴鹿ではスタート直後の1コーナーでプロストと接触し、2台ともリタイア。セナの2度目のチャンピオンが決まりました。セナは1年後、わざとぶつけたことを認めています。": [
    "At Suzuka, Senna and Prost collided at the first corner just after the start and both retired, which gave Senna his second title. A year later Senna admitted it was intentional.",
    "Em Suzuka, Senna e Prost bateram na primeira curva logo após a largada e os dois abandonaram, o que deu a Senna o segundo título. Um ano depois, Senna admitiu que foi de propósito.",
    "En Suzuka, Senna y Prost chocaron en la primera curva justo tras la salida y ambos abandonaron, lo que dio a Senna su segundo título. Un año después, Senna admitió que fue intencionado.",
  ],
  "フェラーリに移ったプロストが、チャンピオンの1番をつけて走った車。F1-90とも呼ばれます。プロストが5勝、マンセルが1勝しました。": [
    "Prost moved to Ferrari and raced it with the champion's number 1. Also called the F1-90. Prost won five races and Mansell one.",
    "Prost foi para a Ferrari e correu com o número 1 de campeão. Também chamado de F1-90. Prost venceu cinco corridas e Mansell, uma.",
    "Prost fichó por Ferrari y corrió con el número 1 de campeón. También llamado F1-90. Prost ganó cinco carreras y Mansell, una.",
  ],
  "フランスでの勝利は、フェラーリのF1通算100勝目。タイトルをセナと争いましたが、鈴鹿の1コーナーの接触で決着しました。": [
    "The win in France was Ferrari's 100th in F1. Prost fought Senna for the title until the first-corner collision at Suzuka settled it.",
    "A vitória na França foi a 100ª da Ferrari na F1. Prost disputou o título com Senna até a batida na primeira curva de Suzuka.",
    "La victoria en Francia fue la número 100 de Ferrari en la F1. Prost peleó el título con Senna hasta el choque en la primera curva de Suzuka.",
  ],
  // ピットガレージ
  "11チーム": ["11 teams", "11 equipes", "11 equipos"],
  "チームとドライバーは、いま覗けます。": [
    "Teams and drivers: come in and look.",
    "Equipes e pilotos já podem ser vistos.",
    "Equipos y pilotos ya se pueden ver.",
  ],
  "2027年のマシンは、発表のあと順番に登場。": [
    "The 2027 cars will arrive one by one after their launches.",
    "Os carros de 2027 chegam um a um, depois dos lançamentos.",
    "Los coches de 2027 llegarán uno a uno, tras sus presentaciones.",
  ],
  "2027年のマシン": ["2027 car", "Carro de 2027", "Coche de 2027"],
  "2026年のマシン": ["2026 car", "Carro de 2026", "Coche de 2026"],
  ガレージを開けています: ["Opening the garage", "Abrindo a garagem", "Abriendo el garaje"],
  "この端末では3Dを表示できませんでした": ["3D could not be shown on this device", "Não foi possível mostrar o 3D neste aparelho", "No se pudo mostrar el 3D en este dispositivo"],
  ななめ前: ["Front 3/4", "Frente 3/4", "Frente 3/4"],
  横: ["Side", "Lado", "Lateral"],
  後ろ: ["Rear", "Traseira", "Trasera"],
  真上: ["Top", "De cima", "Desde arriba"],
  運転席: ["Cockpit", "Cockpit", "Cockpit"],
  自動で回す: ["Auto-rotate", "Girar sozinho", "Giro automático"],
  近づける: ["Zoom in", "Aproximar", "Acercar"],
  離す: ["Zoom out", "Afastar", "Alejar"],
  大きく見る: ["Full screen", "Tela cheia", "Pantalla completa"],
  "なぞると回ります。Fラボの手作り3Dで、フェラーリやF1の公式のものではありません。": [
    "Drag to rotate. Hand-made 3D by F-LABO, not an official Ferrari or F1 product.",
    "Arraste para girar. 3D feito à mão pela F-LABO, não é um produto oficial da Ferrari nem da F1.",
    "Arrastra para girar. 3D hecho a mano por F-LABO; no es un producto oficial de Ferrari ni de la F1.",
  ],
  発表のあと順番に登場: ["Coming here after the launch", "Chega aqui depois do lançamento", "Llegará aquí tras la presentación"],
  発表日はまだ決まっていません: ["Launch date not set yet", "Data ainda não definida", "Fecha aún sin definir"],
  チームスタッフ: ["Team staff", "Staff da equipe", "Staff del equipo"],
  未定: ["TBA", "A definir", "Por confirmar"],
  "2026年の担当。2027年は未発表": [
    "2026 engineer. 2027 not announced yet",
    "Engenheiro em 2026. 2027 ainda não anunciado",
    "Ingeniero en 2026. 2027 aún sin anunciar",
  ],
  "ドライバーは2027年の顔ぶれ。写真は切り抜いて使っています。": [
    "2027 driver line-ups. Photos are cropped.",
    "Pilotos de 2027. Fotos recortadas.",
    "Pilotos de 2027. Fotos recortadas.",
  ],
  "担当者は2026年12月時点。": ["Staff as of December 2026.", "Equipe técnica em dezembro de 2026.", "Personal a diciembre de 2026."],
  チームの歴史: ["Team history", "História da equipe", "Historia del equipo"],
  F1初参戦: ["First F1 season", "Estreia na F1", "Debut en la F1"],
  いまの参戦の始まり: ["Current team since", "Equipe atual desde", "Equipo actual desde"],
  通算優勝: ["Grand Prix wins", "Vitórias em GPs", "Victorias en GP"],
  優勝: ["Wins", "Vitórias", "Victorias"],
  コンストラクターズタイトル: ["Constructors' titles", "Títulos de construtores", "Títulos de constructores"],
  ドライバーズタイトル: ["Drivers' titles", "Títulos de pilotos", "Títulos de pilotos"],
  "昔の参戦と前身のチーム（上の数字には入れていません）": [
    "Earlier entry and predecessor teams (not included above)",
    "Participação antiga e equipes anteriores (não incluídas acima)",
    "Participación antigua y equipos anteriores (no incluidos arriba)",
  ],
  "前身のチーム（上の数字には入れていません）": [
    "Predecessor teams (not included above)",
    "Equipes anteriores (não incluídas acima)",
    "Equipos anteriores (no incluidos arriba)",
  ],
  "2026年最終戦アブダビGP（12月6日）終了時点。いまの名前で続けて参戦している年だけを数えています。": [
    "As of the 2026 season finale in Abu Dhabi (6 December). Counts only the current continuous run under this team name.",
    "Até o fim da temporada de 2026, em Abu Dhabi (6 de dezembro). Conta só o período contínuo atual com este nome de equipe.",
    "Hasta el final de la temporada 2026, en Abu Dabi (6 de diciembre). Solo cuenta el periodo continuo actual con este nombre de equipo.",
  ],
  撮影: ["Photo", "Foto", "Foto"],
  // ニュース
  ほかのレース: ["Other series", "Outras categorias", "Otras categorías"],
  過去のニュースを見る: ["News archive", "Arquivo de notícias", "Archivo de noticias"],
  ニュース一覧: ["All news", "Todas as notícias", "Todas las noticias"],
  // メニュー・フッター
  "2026年のレースレビュー": ["2026 race review", "Análise da corrida de 2026", "Análisis de la carrera de 2026"],
  "2026年のバーレーンGPは、マレーシアのセパンで開催": [
    "The 2026 Bahrain GP was held at Sepang, Malaysia",
    "O GP do Bahrein de 2026 foi em Sepang, na Malásia",
    "El GP de Baréin de 2026 se corrió en Sepang, Malasia",
  ],
  "年を押すと、その年のレースレビューが開きます。": [
    "Tap a year to open its race reviews.",
    "Toque em um ano para abrir as análises.",
    "Toca un año para abrir sus análisis.",
  ],
  開幕戦のあとに載せます: ["After the opening race", "Após a primeira corrida", "Tras la primera carrera"],
  "まだレビューはありません。開幕戦のあとに載せます。": [
    "No reviews yet. They start after the opening race.",
    "Ainda não há análises. Elas começam após a primeira corrida.",
    "Aún no hay análisis. Empezarán tras la primera carrera.",
  ],
  レビュー: ["Reviews", "Análises", "Análisis"],
  レースレビュー: ["Race reviews", "Análises das corridas", "Análisis de carreras"],
  "1戦ずつ振り返る": ["Every race, one by one", "Corrida por corrida", "Carrera por carrera"],
  Fラボ検定: ["F-LABO quiz", "Quiz F-LABO", "Quiz F-LABO"],
  F1クイズ: ["Test your F1 knowledge", "Teste seus conhecimentos", "Pon a prueba lo que sabes"],
  動画はこちら: ["Our videos", "Nossos vídeos", "Nuestros vídeos"],
  運営者情報: ["About", "Sobre", "Acerca de"],
  お問い合わせ: ["Contact", "Contato", "Contacto"],
  プライバシーポリシー: ["Privacy policy", "Privacidade", "Privacidad"],
  "写真・図の出典": ["Photo and map credits", "Créditos de fotos e mapas", "Créditos de fotos y mapas"],
  "当サイトは、F1・FIA・各チームの公式サイトではありません。": [
    "Unofficial site. Not associated with Formula 1, the FIA or any team.",
    "Site não oficial, sem ligação com a Fórmula 1, a FIA ou as equipes.",
    "Sitio no oficial, sin relación con la Fórmula 1, la FIA ni los equipos.",
  ],
  // 2026年の振り返り
  "2026年 最終戦アブダビGP": ["2026 finale: Abu Dhabi GP", "Final de 2026: GP de Abu Dhabi", "Final de 2026: GP de Abu Dabi"],
  "4番手スタートから、57周目に逆転優勝": [
    "From fourth on the grid to the lead on lap 57",
    "De quarto no grid à liderança na volta 57",
    "Del cuarto puesto al liderato en la vuelta 57",
  ],
  スタート: ["Start", "Largada", "Salida"],
  ゴール: ["Finish", "Chegada", "Meta"],
  決勝結果: ["Result", "Resultado", "Resultado"],
  "2026年の順位を見る": ["2026 standings", "Classificação de 2026", "Clasificación de 2026"],
  "2026年の全レース結果を見る": ["All 2026 results", "Resultados de 2026", "Resultados de 2026"],
};

/** 「第3戦」。数字が入る言葉 */
export function roundLabel(lang: string, n: number): string {
  return lang === "ja" ? `第${n}戦` : lang === "pt" ? `Etapa ${n}` : lang === "es" ? `Ronda ${n}` : `Round ${n}`;
}

const IDX: Record<Exclude<OwnLang, "ja">, 0 | 1 | 2> = { en: 0, pt: 1, es: 2 };

/** 日本語の文を lang の言葉にする。辞書に無いときは英語、それも無ければ日本語 */
export function translate(lang: string, ja: string): string {
  if (!isOwnLang(lang) || lang === "ja") return ja;
  return D[ja]?.[IDX[lang]] ?? ja;
}

export const hasTranslation = (ja: string) => ja in D;
