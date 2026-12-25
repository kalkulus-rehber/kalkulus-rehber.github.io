import type { TopicContent } from '../../types/curriculum';

export const CH00_TOPICS: TopicContent[] = [
  {
    id: 'ch0-t1',
    chapterId: 'ch0',
    number: '0.1',
    title: 'Kümeler',
    shortSummary: 'Alt küme, birleşim, kesişim, fark, tümleyen, eleman sayısı ve Kartezyen çarpım.',
    pdfPages: 'Kitap s. 1–3, 12',
    blocks: [
      {
        type: 'heading',
        text: 'Kalkülüs Neden Kümelerle Başlar?',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir fonksiyonu tanımlarken "hangi sayıları yerine koyabiliriz?", bir eşitsizliği çözerken "hangi $x$ değerleri şartı sağlar?" ya da bir limit ararken "hangi aralıkta $a$ noktasına yaklaşıyoruz?" sorularını sorarız. Bunların her birinin cevabı bir sayı topluluğudur. Matematikte bu topluluklara **küme** adını veririz; bu nedenle kümeler teorisi, kalkülüsün ortak grameridir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Küme, Eleman ve Gösterim Biçimleri',
        body: [
          String.raw`Belirli özelliklere sahip nesnelerin oluşturduğu topluluğa **küme**, bu topluluğu oluşturan her bir nesneye **eleman** denir. $a$ nesnesi $A$ kümesine aitse $a \in A$, ait değilse $a \notin A$ yazılır.`,
          String.raw`Bir kümeyi iki yolla tarif edebiliriz: **liste yöntemiyle** elemanları tek tek yazarak ($A = \{1, 2, 3\}$) veya **ortak özellik yöntemiyle** kuralı belirterek ($A = \{x : x \text{ bir asal sayıdır ve } x < 10\}$). Buradaki $:$ işareti "öyle ki" anlamına gelir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Alt Küme, Eşitlik ve Boş Küme',
      },
      {
        type: 'paragraph',
        text: String.raw`İki kümeyi kıyaslamak istediğimizde "biri diğerinin içinde mi?" diye bakarız. Örneğin her doğal sayı aynı zamanda bir tam sayıdır; bunu mantıksal olarak $x \in \mathbb{N} \Rightarrow x \in \mathbb{Z}$ şeklinde söyleriz.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Alt Küme, Özalt Küme, Eşit Küme ve Boş Küme',
        body: [
          String.raw`**Alt küme:** $A$ kümesinin her elemanı $B$ kümesinin de elemanıysa $A$, $B$'nin alt kümesidir ve $A \subset B$ (veya $A \subseteq B$) yazılır: $A \subset B \iff [x \in A \Rightarrow x \in B]$.`,
          String.raw`**Özalt küme:** $A \subset B$ ve $A \neq B$ ise $A$, $B$'nin özalt kümesidir.`,
          String.raw`**Küme eşitliği:** İki kümenin aynı elemanlardan oluşması için karşılıklı kapsama gerekir: $A = B \iff (A \subset B \text{ ve } B \subset A)$. İspat sorularında $A = B$ göstermek için iki yönü ayrı ayrı kanıtlamak standart yöntemdir.`,
          String.raw`**Boş küme:** Hiçbir elemanı olmayan kümeye boş küme denir ve $\varnothing$ ile gösterilir. "$\varnothing$ içinde olup $A$'da olmayan eleman" bulunamayacağı için her $A$ kümesi adına $\varnothing \subset A$ doğrudur.`,
        ],
      },
      {
        type: 'heading',
        text: 'Küme İşlemleri ve Venn Şeması',
      },
      {
        type: 'paragraph',
        text: String.raw`Çoğu problemde birden fazla koşulu aynı anda ("ve") ya da en az birini ("veya") sağlayan değerleri ararız. Eşitsizlik sistemlerinde ortak çözüm kümesini alırken kesişim, parçalı durumları birleştirirken birleşim, bir tanım kümesinden paydayı sıfır yapan noktaları çıkarırken ise fark işlemi kullanırız.`,
      },
      {
        type: 'table',
        headers: ['İşlem', 'Gösterim', 'Ortak Özellik Tanımı', 'Mantık Karşılığı'],
        rows: [
          ['Birleşim', String.raw`$A \cup B$`, String.raw`$\{x : x \in A \text{ veya } x \in B\}$`, 'veya (en az biri)'],
          ['Kesişim (Arakesit)', String.raw`$A \cap B$`, String.raw`$\{x : x \in A \text{ ve } x \in B\}$`, 've (ikisi birden)'],
          ['Fark', String.raw`$A \setminus B$`, String.raw`$\{x : x \in A \text{ ve } x \notin B\}$`, String.raw`$A$'da olup $B$'de olmayan`],
          ['Tümleyen', String.raw`$A'$`, String.raw`$\{x \in E : x \notin A\}$`, String.raw`$E$ evrensel kümesinde değil`],
        ],
        caption: 'Temel küme işlemlerinin ortak özellik tanımları ve mantık bağlaçlarıyla eşleşmesi.',
      },
      {
        type: 'diagram',
        diagramId: 'venn-operations',
        caption: 'Venn şemasında birleşim, kesişim, fark ve tümleyen bölgelerinin geometrik gösterimi.',
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Ayrık Kümeler ve De Morgan Kuralları',
        body: [
          String.raw`İki kümenin ortak elemanı yoksa, yani $A \cap B = \varnothing$ ise $A$ ve $B$ kümelerine **ayrık kümeler** denir.`,
          String.raw`Tümleyen alırken birleşim kesişime, kesişim birleşime dönüşür. Ayrıca fark işlemi tümleyen diliyle $A \setminus B = A \cap B'$ şeklinde yazılabilir.`,
        ],
        latex: String.raw`\begin{aligned} (A \cup B)' &= A' \cap B' \\ (A \cap B)' &= A' \cup B' \\ A \setminus (B \cap C) &= (A \setminus B) \cup (A \setminus C) \end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Eleman Sayısı (Dahil Etme–Dışlama İlkesi)',
      },
      {
        type: 'paragraph',
        text: String.raw`Sonlu bir $A$ kümesinin eleman sayısı $s(A)$ (bazı kaynaklarda $n(A)$) ile gösterilir. $A \cup B$'deki elemanları sayarken $s(A) + s(B)$ toplarsak, ortak bölgedeki $A \cap B$ elemanlarını iki kez saymış oluruz. Dengeyi sağlamak için bu fazlalığı bir kez çıkarırız.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} s(A \cup B) &= s(A) + s(B) - s(A \cap B) \\ s(A \cup B \cup C) &= s(A) + s(B) + s(C) - s(A \cap B) - s(A \cap C) - s(B \cap C) + s(A \cap B \cap C) \end{aligned}`,
        caption: 'İki ve üç küme için dahil etme–dışlama formülleri.',
      },
      {
        type: 'paragraph',
        text: String.raw`Üçlü formül nereden gelir? $(A \cup B) \cup C$ şeklinde gruplayıp ikili kuralı uyguladığımızda $s(A \cup B) + s(C) - s((A \cup B) \cap C)$ elde ederiz. Dağılma özelliğiyle $(A \cup B) \cap C = (A \cap C) \cup (B \cap C)$ yazar ve ikili kuralı bir kez daha uygularsak, merkezdeki $A \cap B \cap C$ bölgesinin üç kez eklenip üç kez çıkarıldığını ve en sonda bir kez geri eklenmesi gerektiğini doğrudan görürüz.`,
      },
      {
        type: 'heading',
        text: 'Kartezyen Çarpım: Sayı Doğrusundan Düzleme Köprü',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir kümeyi tek başına düşündüğümüzde tek boyutlu bir liste veya doğru üzerindeyizdir. Oysa fonksiyon grafiklerini çizmek için $(x, y)$ gibi sırası önemli ikililere ihtiyaç duyarız; $(1, 3)$ ile $(3, 1)$ düzlemde farklı noktalardır. **Kartezyen çarpım** işte bu sıralı ikililerin kümesidir.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Kartezyen Çarpım',
        body: [
          String.raw`Birinci bileşeni $A$'dan, ikinci bileşeni $B$'den seçilen tüm sıralı $(a, b)$ ikililerinin kümesine $A$ ile $B$'nin **Kartezyen çarpımı** denir ve $A \times B$ yazılır.`,
          String.raw`Genel olarak $A \neq B$ ve her ikisi boş değilken $A \times B \neq B \times A$ olur; yani çarpım değişmeli değildir. Sonlu kümelerde $s(A \times B) = s(A) \cdot s(B)$ eşitliği geçerlidir. Özellikle $\mathbb{R} \times \mathbb{R} = \mathbb{R}^2$, analitik düzlemin kendisidir.`,
        ],
        latex: String.raw`A \times B = \{(a, b) : a \in A \text{ ve } b \in B\}`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Sık Yapılan Hata: Eleman ile Alt Kümeyi Karıştırmak',
        body: [
          String.raw`$A = \{1, 2, \{3\}\}$ kümesinde $3$ sayısı kümenin elemanı değildir; $\{3\}$ kümesi tek bir eleman olarak $A$'nın içindedir. Dolayısıyla $\{3\} \in A$ doğrudur ama $\{3\} \subset A$ yanlıştır.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t1-ex-01',
        title: 'Fark ve Tümleyen Özdeşliğinin İspatı',
        problem: String.raw`Herhangi $A, B$ alt kümeleri ($A, B \subset E$) için $A' - B' = B \setminus A$ eşitliğini gösteriniz.`,
        steps: [
          String.raw`İki kümenin eşitliğini göstermek için herhangi bir $x$ elemanının sol tarafta olmasının sağ tarafta olmasına denk ($\iff$) olduğunu gösteririz.`,
          String.raw`Fark tanımını uygula: $x \in A' - B' \iff x \in A' \text{ ve } x \notin B'$.`,
          String.raw`Tümleyen tanımını kullan ($x \in A' \iff x \notin A$ ve $x \notin B' \iff x \in B$): bu ifade $x \notin A \text{ ve } x \in B$ koşuluna denktir.`,
          String.raw`"ve" bağlacının değişme özelliğini uygula: $x \in B \text{ ve } x \notin A$.`,
          String.raw`Yeniden fark tanımına dön: bu ifade tam olarak $x \in B \setminus A$ demektir.`,
        ],
        finalAnswer: String.raw`Her $x \in E$ için $x \in A' - B' \iff x \in B \setminus A$ olduğundan $A' - B' = B \setminus A$ elde edilir.`,
      },
      {
        id: 'ch0-t1-ex-02',
        title: 'Kartezyen Çarpım ve Kesişim Dağılması',
        problem: String.raw`$A = \{1, 2, 3\}$, $B = \{2, 4\}$ ve $C = \{4, 5\}$ olduğuna göre $(A \cap B) \times (B \cup C)$ kümesini ve eleman sayısını bulunuz.`,
        steps: [
          String.raw`Önce kesişim tanımına göre ortak elemanları belirle: $A \cap B = \{2\}$, dolayısıyla $s(A \cap B) = 1$.`,
          String.raw`Sonra birleşim tanımına göre her iki kümedeki tüm elemanları tekrarsız birleştir: $B \cup C = \{2, 4, 5\}$, dolayısıyla $s(B \cup C) = 3$.`,
          String.raw`Kartezyen çarpım tanımı gereği birinci bileşeni $A \cap B$'den, ikinci bileşeni $B \cup C$'den alarak tüm sıralı ikilileri oluştur: $\{(2, 2), (2, 4), (2, 5)\}$.`,
          String.raw`Eleman sayısı formülüyle doğrula: $s((A \cap B) \times (B \cup C)) = s(A \cap B) \cdot s(B \cup C) = 1 \cdot 3 = 3$.`,
        ],
        finalAnswer: String.raw`$(A \cap B) \times (B \cup C) = \{(2, 2), (2, 4), (2, 5)\}$ ve eleman sayısı $3$'tür.`,
      },
      {
        id: 'ch0-t1-ex-03',
        title: 'Üçlü Dahil Etme–Dışlama Problemi',
        problem: String.raw`$40$ öğrencilik bir sınıfta Matematik ($M$) alan $22$, Fizik ($F$) alan $18$, Kimya ($K$) alan $15$ kişi vardır. $M \cap F$'de $8$, $M \cap K$'da $6$, $F \cap K$'da $5$ ve üç dersi birden alan $2$ öğrenci olduğuna göre bu üç dersten hiçbirini almayan kaç öğrenci vardır?`,
        steps: [
          String.raw`En az bir dersi alan öğrencilerin kümesi $M \cup F \cup K$ olduğundan üçlü dahil etme–dışlama formülünü yaz: $s(M \cup F \cup K) = s(M) + s(F) + s(K) - s(M \cap F) - s(M \cap K) - s(F \cap K) + s(M \cap F \cap K)$.`,
          String.raw`Verilen sayıları yerine koy: $s(M \cup F \cup K) = 22 + 18 + 15 - 8 - 6 - 5 + 2$.`,
          String.raw`Aritmetiği adım adım yap: $(22 + 18 + 15) = 55$, ikili kesişimler toplamı $8 + 6 + 5 = 19$, böylece $55 - 19 + 2 = 38$.`,
          String.raw`Tümleyen kuralına göre hiçbir dersi almayanların sayısı: $s((M \cup F \cup K)') = 40 - 38 = 2$.`,
        ],
        finalAnswer: String.raw`$2$ öğrenci üç dersten hiçbirini almamaktadır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t1-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$A = \{x \in \mathbb{Z} : -2 \le x < 3\}$ ve $B = \{0, 2, 4\}$ kümeleri için $A \setminus B$ ve $A \cap B$ kümelerini liste yöntemiyle yazınız.`,
        hint: String.raw`Önce $A$'nın elemanlarını $-2$'den başlayıp $3$'e kadar ($3$ hariç) tek tek listeleyin.`,
        answer: String.raw`$A \setminus B = \{-2, -1, 1\}$ ve $A \cap B = \{0, 2\}$.`,
        steps: [
          String.raw`Tam sayı şartı ve $-2 \le x < 3$ aralığından $A = \{-2, -1, 0, 1, 2\}$ elde edilir.`,
          String.raw`Kesişim tanımı gereği iki kümenin ortak elemanları: $A \cap B = \{0, 2\}$.`,
          String.raw`Fark tanımı gereği $A$'da olup $B$'de bulunmayan elemanlar: $A \setminus B = \{-2, -1, 1\}$.`,
        ],
      },
      {
        id: 'ch0-t1-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$A, B \subset E$ olmak üzere $A \cap B = \varnothing \iff B \subset A'$ önermesinin doğruluğunu gösteriniz.`,
        hint: String.raw`İki yönlü ispat yapın: ($\Rightarrow$) yönünde keyfi bir $x \in B$ alıp $x \in A'$ olduğunu gösterin.`,
        answer: String.raw`Her iki yön de tanımlar üzerinden doğrudan sağlandığı için önerme doğrudur.`,
        steps: [
          String.raw`($\Rightarrow$) $A \cap B = \varnothing$ kabul edelim. Herhangi bir $x \in B$ alırsak, ortak eleman olamayacağından $x \notin A$ olur. Tümleyen tanımına göre bu $x \in A'$ demektir; yani $B \subset A'$.`,
          String.raw`($\Leftarrow$) $B \subset A'$ kabul edelim. Bir an için $A \cap B \neq \varnothing$ olsaydı bir $x \in A$ ve $x \in B$ bulunurdu. $B \subset A'$ olduğu için $x \in A'$, yani $x \notin A$ olurdu. Bu çelişki $A \cap B = \varnothing$ olmasını zorunlu kılar.`,
        ],
      },
      {
        id: 'ch0-t1-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Boş olmayan $A, B, C$ kümeleri için $s(A) = 4$, $s(B \setminus C) = 3$, $s(B \cap C) = 2$ ve $(A \times B) \cap (A \times C) = A \times (B \cap C)$ özelliği kullanıldığında $s(A \times B)$ ile $s((A \times B) \setminus (A \times C))$ değerlerini bulunuz.`,
        hint: String.raw`Önce $B = (B \setminus C) \cup (B \cap C)$ ayrık birleşiminden $s(B)$'yi hesaplayın.`,
        answer: String.raw`$s(A \times B) = 20$ ve $s((A \times B) \setminus (A \times C)) = 12$.`,
        steps: [
          String.raw`$B \setminus C$ ile $B \cap C$ ayrık olduğundan ve birleşimleri $B$'yi verdiğinden $s(B) = 3 + 2 = 5$.`,
          String.raw`Kartezyen çarpım eleman sayısı: $s(A \times B) = s(A) \cdot s(B) = 4 \cdot 5 = 20$.`,
          String.raw`$(A \times B) \cap (A \times C) = A \times (B \cap C)$ olduğundan kesişimin eleman sayısı $s(A) \cdot s(B \cap C) = 4 \cdot 2 = 8$.`,
          String.raw`Farkın eleman sayısı: $s((A \times B) \setminus (A \times C)) = s(A \times B) - s((A \times B) \cap (A \times C)) = 20 - 8 = 12$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t2',
    chapterId: 'ch0',
    number: '0.2',
    title: 'Sayılar, Aralıklar, Mutlak Değer ve Tam Değer',
    shortSummary: 'Reel sayılar, aralık türleri, komşuluk, mutlak değer eşitsizlikleri ve tam değer fonksiyonu.',
    pdfPages: 'Kitap s. 4–9, 12–13',
    blocks: [
      {
        type: 'heading',
        text: 'Neden Rasyonel Sayılar Yetmedi?',
      },
      {
        type: 'paragraph',
        text: String.raw`Saymak için **doğal sayılar** ($\mathbb{N} = \{0, 1, 2, \dots\}$; bazı derslerde $\{1, 2, 3, \dots\}$), borç ve yön ifade etmek için **tam sayılar** ($\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$), paylaşmak ve oranlamak için **rasyonel sayılar** ($\mathbb{Q} = \{p/q : p, q \in \mathbb{Z},\; q \neq 0\}$) yeterlidir. Peki kenar uzunluğu $1$ olan bir karenin köşegen uzunluğu $\sqrt{2}$'yi bir kesir olarak yazabilir miyiz? Hayır. Sayı doğrusunda rasyonel sayıların dolduramadığı bu boşlukları **irrasyonel sayılar** doldurur; rasyonel ve irrasyonel sayıların birleşimi ise kalkülüsün oyun alanı olan **reel sayılar** kümesi $\mathbb{R}$'yi oluşturur.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'İspat: $\\sqrt{2}$ Bir İrrasyonel Sayıdır',
        body: [
          String.raw`**Olmayana ergi (çelişki) yöntemiyle ispatlayalım:** Bir an için $\sqrt{2}$'nin rasyonel olduğunu varsayalım. O halde aralarında asal ($EBOB(p, q) = 1$) tam sayılarla $\sqrt{2} = p/q$ ($q \neq 0$) yazabiliriz.`,
          String.raw`1. Her iki tarafın karesini alıp düzenleyelim: $p^2 = 2q^2$. Demek ki $p^2$ çift bir sayıdır.`,
          String.raw`2. Tek bir tam sayının ($2k+1$) karesi $4k^2 + 4k + 1$ olup yine tek olduğundan, $p^2$ çiftse $p$ de mutlaka çift olmalıdır. O halde bir $m \in \mathbb{Z}$ için $p = 2m$ yazalım.`,
          String.raw`3. Bunu $p^2 = 2q^2$ eşitliğinde yerine koyalım: $(2m)^2 = 2q^2 \Rightarrow 4m^2 = 2q^2 \Rightarrow q^2 = 2m^2$. Aynı mantıkla $q$ da çift çıkar.`,
          String.raw`4. **Çelişki:** Hem $p$ hem $q$ çift çıktığına göre en büyük ortak bölenleri en az $2$'dir; oysa $p/q$'yu en sade biçimde seçmiştik. Demek ki varsayımımız yanlıştır ve $\sqrt{2} \notin \mathbb{Q}$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Reel Sayıların Sıralama Özellikleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Reel sayıların en önemli gücü, sayı doğrusu üzerinde herhangi ikisinin solda ya da sağda olduğunu her zaman karşılaştırabilmemizdir. Toplama ve çarpmanın sıralamayı nasıl etkilediği, eşitsizlik çözerken yaptığımız her adımın dayanağıdır.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'Temel Sıralama Kuralları',
        body: [
          String.raw`**Geçişme:** $a < b$ ve $b < c$ ise $a < c$.`,
          String.raw`**Toplamayla korunma:** $a < b$ ise her $c \in \mathbb{R}$ için $a + c < b + c$.`,
          String.raw`**Pozitif ve negatif çarpan:** $c > 0$ iken $a < b \implies ac < bc$; ancak $c < 0$ iken yön ters döner: $a < b \implies ac > bc$.`,
          String.raw`**Ters çevirme:** Aynı işaretli ($ab > 0$) sayılarda $a < b \implies 1/a > 1/b$. Farklı işaretlilerde yön değişmez ($-2 < 3$ iken $-1/2 < 1/3$).`,
        ],
      },
      {
        type: 'heading',
        text: 'Aralıklar ve Komşuluk Kavramı',
      },
      {
        type: 'paragraph',
        text: String.raw`Reel sayı doğrusunun kesintisiz parçalarına **aralık** denir. Uç noktanın kümeye dahil olup olmadığını köşeli $[ \; ]$ ve yuvarlak $( \; )$ parantezlerle ayırırız; $\pm\infty$ bir reel sayı olmadığı için sonsuzluk tarafında daima yuvarlak parantez kullanılır.`,
      },
      {
        type: 'table',
        headers: ['Aralık Türü', 'Gösterim', 'Küme Tanımı', 'Uç Noktalar'],
        rows: [
          ['Açık aralık', String.raw`$(a, b)$`, String.raw`$\{x \in \mathbb{R} : a < x < b\}$`, 'İkisi de hariç'],
          ['Kapalı aralık', String.raw`$[a, b]$`, String.raw`$\{x \in \mathbb{R} : a \le x \le b\}$`, 'İkisi de dahil'],
          ['Yarı açık aralık', String.raw`$[a, b)$`, String.raw`$\{x \in \mathbb{R} : a \le x < b\}$`, String.raw`$a$ dahil, $b$ hariç`],
          ['Yarı açık aralık', String.raw`$(a, b]$`, String.raw`$\{x \in \mathbb{R} : a < x \le b\}$`, String.raw`$a$ hariç, $b$ dahil`],
          ['Yarı sonsuz', String.raw`$(a, \infty)$`, String.raw`$\{x \in \mathbb{R} : x > a\}$`, String.raw`$a$ hariç`],
          ['Tüm reel eksen', String.raw`$(-\infty, \infty)$`, String.raw`$\mathbb{R}$`, 'Sınırsız'],
        ],
        caption: 'Kalkülüste en sık kullanılan aralık gösterimleri ($a < b$).',
      },
      {
        type: 'paragraph',
        text: String.raw`Bölüm 2'de limite geçtiğimizde "$x$ sayısı $a$'ya yeterince yakın" dememiz gerekecek. Bunun kesin dili **komşuluk**tur: $a \in \mathbb{R}$ ve $\varepsilon > 0$ için $a$'dan uzaklığı $\varepsilon$'dan küçük noktaların kümesine $a$'nın **$\varepsilon$-komşuluğu** denir ve $(a - \varepsilon, a + \varepsilon)$ şeklinde yazılır. Merkez nokta $a$'nın kendisini çıkarırsak **delinmiş komşuluk** $N_\varepsilon^*(a) = (a - \varepsilon, a + \varepsilon) \setminus \{a\}$ elde ederiz.`,
      },
      {
        type: 'heading',
        text: 'Mutlak Değer: Sayı Doğrusunda Uzaklık',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir $a$ sayısının mutlak değeri $|a|$, cebirsel bir işaret silme hilesi değil, geometrik olarak $a$'nın başlangıç noktasına ($0$'a) olan **uzaklığıdır**. İki sayı arasındaki $|x - a|$ ifadesi de $x$ ile $a$'nın arasındaki uzaklığı ölçer. Bu bakış açısıyla $|x - a| < \varepsilon$ eşitsizliği doğrudan "$x$, $a$'nın $\varepsilon$-komşuluğundadır" cümlesine çevrilir.`,
      },
      {
        type: 'diagram',
        diagramId: 'abs-neighborhood',
        caption: String.raw`$|x - a| < \varepsilon$ eşitsizliğinin sayı doğrusunda merkez $a$ ve yarıçap $\varepsilon$ olan açık komşuluk gösterimi.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Mutlak Değerin Parçalı Tanımı',
        body: [
          String.raw`Her $a \in \mathbb{R}$ için mutlak değer daima negatif olmayan bir uzaklık verir. Bu tanımdan hemen şu kritik sonuç doğar: negatif bir $a$ için $-a$ pozitiftir; yani $|a| = -a$ ifadesindeki eksi işareti "negatif" değil "ters işaretli" anlamındadır.`,
        ],
        latex: String.raw`|a| = \begin{cases} a, & a \ge 0 \\ -a, & a < 0 \end{cases}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Mutlak Değer Özellikleri ve Üçgen Eşitsizliğinin İspatı',
        body: [
          String.raw`Her $a, b \in \mathbb{R}$ ve $r > 0$ için: (1) $|a| \ge 0$ ve $|a| = 0 \iff a = 0$; (2) $|-a| = |a|$; (3) $|ab| = |a||b|$ ve $b \neq 0$ için $|a/b| = |a|/|b|$; (4) $|x| < r \iff -r < x < r$ ve $|x| > r \iff x < -r \text{ veya } x > r$.`,
          String.raw`**Üçgen eşitsizliği:** $|a + b| \le |a| + |b|$. **İspat:** Tanım gereği her reel sayı için $-|a| \le a \le |a|$ ve $-|b| \le b \le |b|$ doğrudur. Bu iki eşitsizliği taraf tarafa toplarsak $-(|a| + |b|) \le a + b \le |a| + |b|$ elde edilir. (4) numaralı özellikten bu doğrudan $|a + b| \le |a| + |b|$ demektir. Eşitlik ancak $a$ ve $b$ aynı işaretliyken ($ab \ge 0$) sağlanır.`,
          String.raw`**Ters üçgen eşitsizliği:** $||a| - |b|| \le |a - b|$. **İspat:** $a = (a - b) + b$ yazıp üçgen eşitsizliğini uygula: $|a| \le |a - b| + |b| \implies |a| - |b| \le |a - b|$. Benzer biçimde $|b| - |a| \le |b - a| = |a - b|$ elde edilir. İki eşitsizliğin birleşimi $||a| - |b|| \le |a - b|$ verir ($b$ yerine $-b$ alırsak $||a| - |b|| \le |a + b|$).`,
        ],
      },
      {
        type: 'heading',
        text: 'Tam Değer (En Büyük Tam Sayı) Fonksiyonu',
      },
      {
        type: 'paragraph',
        text: String.raw`Sayı doğrusunda herhangi bir $x$ reel sayısını aldığımızda, onu aşmayan (yani ona eşit ya da solunda kalan) en büyük tam sayıya $x$'in **tam değeri** denir ve $[\![x]\!]$ ile gösterilir. Pozitif sayılarda bu "küsuratı atmak" gibi görünür ($[\![3.6]\!] = 3$), fakat negatif sayılarda **sola** yuvarlamak gerektiği için dikkat ister: $-2.3$'ün solundaki en büyük tam sayı $-2$ değil, $-3$'tür.`,
      },
      {
        type: 'callout',
        kind: 'definition',
        title: 'Tam Değer Tanımı ve Temel Eşitsizlik',
        body: [
          String.raw`Her $x \in \mathbb{R}$ için $n = [\![x]\!]$ tam sayısı, $n \le x < n + 1$ çift eşitsizliğini sağlayan tek tam sayıdır. Buna eşdeğer olarak her $x \in \mathbb{R}$ için $x - 1 < [\![x]\!] \le x$ yazabiliriz.`,
          String.raw`Örnekler: $[\![4]\!] = 4$, $[\![2.99]\!] = 2$, $[\![0]\!] = 0$, $[\![-0.1]\!] = -1$, $[\![-3.6]\!] = -4$.`,
        ],
        latex: String.raw`[\![x]\!] = n \iff n \in \mathbb{Z} \text{ ve } n \le x < n + 1`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Tam Değer İçinden Çarpan Dışarı Çıkmaz',
        body: [
          String.raw`Öğrencilerin en sık düştüğü tuzak $n \cdot [\![a]\!] = [\![n \cdot a]\!]$ sanmaktır. Kitaptaki karşı örneğe bakalım: $a = 3.6$ ve $n = 4$ iken $4[\![3.6]\!] = 4 \cdot 3 = 12$, buna karşın $[\![4 \cdot 3.6]\!] = [\![14.4]\!] = 14$ çıkar. Dolayısıyla katsayılar dışarı alınamaz.`,
        ],
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Tam Değerin Temel Özellikleri',
        body: [
          String.raw`1. **Tam sayı kaydırma:** Her $a \in \mathbb{R}$ ve $m \in \mathbb{Z}$ için $[\![a + m]\!] = [\![a]\!] + m$. (Tam sayı dışarı güvenle çıkar, çünkü $a$'nın kesirli kısmını değiştirmez.)`,
          String.raw`2. **Süper-toplamsallık:** Her $a, b \in \mathbb{R}$ için $[\![a + b]\!] \ge [\![a]\!] + [\![b]\!]$. (İki sayının kesirli kısımları toplamı $1$'i aşarsa fazladan bir tam sayı ortaya çıkar.)`,
        ],
        latex: String.raw`\begin{aligned} [\![a + m]\!] &= [\![a]\!] + m \quad (m \in \mathbb{Z}) \\ [\![a + b]\!] &\ge [\![a]\!] + [\![b]\!] \quad (a, b \in \mathbb{R}) \end{aligned}`,
      },
      {
        type: 'paragraph',
        text: String.raw`Tam değerli bir eşitsizliği çözerken (örneğin $[\![u]\!] \le k$, burada $k \in \mathbb{Z}$), $u$ sayısının $k + 1$'e ulaşmadığı sürece tam değerinin en fazla $k$ olacağını hatırlarız: $[\![u]\!] \le k \iff u < k + 1$. Benzer şekilde $[\![u]\!] < k$ (yani $[\![u]\!] \le k - 1$) ise $u < k$ elde edilir.`,
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t2-ex-01',
        title: 'İki Mutlak Değerli Denklem (Kritik Nokta Yöntemi)',
        problem: String.raw`$|x - 1| + |x + 2| = 5$ denkleminin çözüm kümesini bulunuz.`,
        steps: [
          String.raw`Mutlak değerlerin içini sıfır yapan kritik noktaları bul: $x - 1 = 0 \implies x = 1$ ve $x + 2 = 0 \implies x = -2$. Bu noktalar sayı doğrusunu üç bölgeye ayırır: $(-\infty, -2)$, $[-2, 1)$ ve $[1, \infty)$.`,
          String.raw`**Bölge 1 ($x < -2$):** Her iki iç ifade de negatiftir; mutlak değerler eksiyle çıkar: $-(x - 1) - (x + 2) = 5 \implies -2x - 1 = 5 \implies -2x = 6 \implies x = -3$. $-3 < -2$ koşulunu sağladığından geçerlidir.`,
          String.raw`**Bölge 2 ($-2 \le x < 1$):** $x - 1 < 0$ ve $x + 2 \ge 0$ olduğundan $-(x - 1) + (x + 2) = 5 \implies 3 = 5$ çelişkisi çıkar. Bu aralıkta çözüm yoktur. (Geometrik olarak $-2$ ile $1$ arasındaki uzaklık $3$ olduğundan toplam $5$ olamaz.)`,
          String.raw`**Bölge 3 ($x \ge 1$):** Her iki ifade de negatif olmadığından $(x - 1) + (x + 2) = 5 \implies 2x + 1 = 5 \implies 2x = 4 \implies x = 2$. $2 \ge 1$ koşulunu sağladığından geçerlidir.`,
        ],
        finalAnswer: String.raw`Çözüm kümesi $\{-3, 2\}$'dir.`,
      },
      {
        id: 'ch0-t2-ex-02',
        title: 'Mutlak Değerli Eşitsizlik ve Komşuluk Yorumu',
        problem: String.raw`$|x - 2| < |x|$ eşitsizliğini sağlayan reel sayıların kümesini bulunuz.`,
        steps: [
          String.raw`Her iki taraf da negatif olmayan (uzaklık ifade eden) çokluklar olduğundan, eşitsizliğin her iki tarafının karesini almak denk bir eşitsizlik verir: $(x - 2)^2 < x^2$.`,
          String.raw`Tam kare açılımını uygula: $x^2 - 4x + 4 < x^2$.`,
          String.raw`Her iki taraftan $x^2$ çıkar: $-4x + 4 < 0 \implies 4 < 4x$.`,
          String.raw`Pozitif $4$ sayısına böl (sıralama yönü korunur): $1 < x$. (Geometrik yorum: $2$'ye uzaklığı $0$'a uzaklığından küçük olan noktalar, orta nokta $1$'in sağındadır.)`,
        ],
        finalAnswer: String.raw`Çözüm kümesi $(1, \infty)$ aralığıdır.`,
      },
      {
        id: 'ch0-t2-ex-03',
        title: 'Tam Değer İçeren Eşitsizlik',
        problem: String.raw`$[\![2x + 3]\!] \le 8$ eşitsizliğinin çözüm kümesini bulunuz.`,
        steps: [
          String.raw`Tam sayı kaydırma özelliğini ($[\![a + m]\!] = [\![a]\!] + m$) uygula: $[\![2x]\!] + 3 \le 8$.`,
          String.raw`Her iki taraftan $3$ çıkar: $[\![2x]\!] \le 5$.`,
          String.raw`Tam değer tanımına göre $[\![u]\!] \le k$ ($k \in \mathbb{Z}$) eşitsizliği $u < k + 1$ koşuluna denktir; dolayısıyla $2x < 6$.`,
          String.raw`Pozitif $2$'ye böl: $x < 3$.`,
        ],
        finalAnswer: String.raw`Çözüm kümesi $(-\infty, 3)$ aralığıdır.`,
      },
      {
        id: 'ch0-t2-ex-04',
        title: 'Mutlak Değer İfadelerinde Çarpım/Toplam Sınırı',
        problem: String.raw`$|a + 2| < 1$ ve $|b - 3| < 2$ eşitsizliklerini sağlayan $a, b \in \mathbb{R}$ için $a - b$ ve $ab$ ifadelerinin hangi açık aralıklarda bulunduğunu belirleyiniz.`,
        steps: [
          String.raw`Mutlak değer açma kuralını ($|x - c| < r \iff c - r < x < c + r$) uygula: $-1 < a + 2 < 1 \implies -3 < a < -1$ ve $-2 < b - 3 < 2 \implies 1 < b < 5$.`,
          String.raw`$a - b$ için önce $b$ aralığını $-1$ ile çarpıp yönü ters çevir: $-5 < -b < -1$.`,
          String.raw`$-3 < a < -1$ ile $-5 < -b < -1$ eşitsizliklerini taraf tarafa topla: $-8 < a - b < -2$.`,
          String.raw`$ab$ çarpımında $a < 0$ ve $b > 0$ olduğundan mutlak değerlerle çalışmak güvenlidir: $1 < |a| < 3$ ve $1 < |b| < 5$. Aynı pozitif eşitsizlikleri çarp: $1 < |ab| < 15$. İşaret negatif olduğundan $-15 < ab < -1$.`,
        ],
        finalAnswer: String.raw`$a - b \in (-8, -2)$ ve $ab \in (-15, -1)$ aralıklarındadır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t2-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$1$ sayısının $2$-komşuluğunu ve $2$ sayısının $\frac{1}{10}$-komşuluğunu hem açık aralık hem de mutlak değer eşitsizliği biçiminde yazınız.`,
        hint: String.raw`$a$'nın $\varepsilon$-komşuluğu $|x - a| < \varepsilon \iff (a - \varepsilon, a + \varepsilon)$ biçimindedir.`,
        answer: String.raw`$|x - 1| < 2 \iff (-1, 3)$ ve $|x - 2| < \frac{1}{10} \iff \left(\frac{19}{10}, \frac{21}{10}\right)$.`,
        steps: [
          String.raw`$a = 1$ ve $\varepsilon = 2$ için $|x - 1| < 2 \iff 1 - 2 < x < 1 + 2 \iff (-1, 3)$.`,
          String.raw`$a = 2$ ve $\varepsilon = \frac{1}{10}$ için $|x - 2| < \frac{1}{10} \iff 2 - \frac{1}{10} < x < 2 + \frac{1}{10} \iff \left(\frac{19}{10}, \frac{21}{10}\right)$.`,
        ],
      },
      {
        id: 'ch0-t2-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$|3x - 1| = 3x - 1$ ve $|2x - 4| = 4 - 2x$ denklemlerinin her birinin çözüm kümesini bulunuz.`,
        hint: String.raw`$|u| = u \iff u \ge 0$ ve $|u| = -u \iff u \le 0$ özdeşliklerini kullanın.`,
        answer: String.raw`Birinci denklem için $\left[\frac{1}{3}, \infty\right)$, ikinci denklem için $(-\infty, 2]$.`,
        steps: [
          String.raw`Mutlak değer tanımına göre $|3x - 1| = 3x - 1 \iff 3x - 1 \ge 0 \iff x \ge \frac{1}{3}$, yani $\left[\frac{1}{3}, \infty\right)$.`,
          String.raw`Yine tanımdan $|2x - 4| = -(2x - 4) \iff 2x - 4 \le 0 \iff x \le 2$, yani $(-\infty, 2]$.`,
        ],
      },
      {
        id: 'ch0-t2-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$[\![x + 3]\!] = 2[\![x]\!] - 3$ denkleminin çözüm kümesini bulunuz.`,
        hint: String.raw`$3$ tam sayısını dışarı alın, sonra $[\![x]\!]$ değerini çözüp $n \le x < n + 1$ aralığına geçin.`,
        answer: String.raw`Çözüm kümesi $[6, 7)$ aralığıdır.`,
        steps: [
          String.raw`Tam sayı kaydırma özelliğini uygula: $[\![x]\!] + 3 = 2[\![x]\!] - 3$.`,
          String.raw`Benzer terimleri bir tarafa topla: $6 = [\![x]\!]$.`,
          String.raw`Tam değer tanımını ($[\![x]\!] = n \iff n \le x < n + 1$) kullan: $6 \le x < 7$.`,
        ],
      },
      {
        id: 'ch0-t2-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$0 < a < b$ olmak üzere geometrik ortalama ile aritmetik ortalama arasındaki $a < \sqrt{ab} < \frac{a + b}{2}$ eşitsizliğini ispatlayınız.`,
        hint: String.raw`Sağdaki eşitsizlik için $(\sqrt{b} - \sqrt{a})^2 > 0$ ifadesini açın.`,
        answer: String.raw`İki taraf da adım adım pozitif kare ve sıralama özellikleriyle kanıtlanmıştır.`,
        steps: [
          String.raw`Sol eşitsizlik için $0 < a < b$ eşitsizliğini pozitif $a$ ile çarp: $a^2 < ab$. Pozitif sayılarda karekök sıralamayı koruduğundan $a < \sqrt{ab}$.`,
          String.raw`Sağ eşitsizlik için $a \neq b$ ve $a, b > 0$ olduğundan $\sqrt{b} - \sqrt{a} \neq 0$, dolayısıyla $(\sqrt{b} - \sqrt{a})^2 > 0$.`,
          String.raw`Kareyi aç: $b - 2\sqrt{ab} + a > 0 \implies a + b > 2\sqrt{ab}$.`,
          String.raw`Pozitif $2$ sayısına böl: $\sqrt{ab} < \frac{a + b}{2}$. Birleştirince $a < \sqrt{ab} < \frac{a + b}{2}$ elde edilir.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t3',
    chapterId: 'ch0',
    number: '0.3',
    title: 'Üslü ve Köklü Çokluklar',
    shortSummary: 'Üs kuralları, köklü ifadelerin özellikleri, rasyonelleştirme ve temel özdeşlikler.',
    pdfPages: 'Kitap s. 9–11, 13',
    blocks: [
      {
        type: 'heading',
        text: 'Kalkülüste Üsler ve Kökler Neden Aynı Dildir?',
      },
      {
        type: 'paragraph',
        text: String.raw`İlk bakışta $\sqrt[3]{x^2}$ ve $\frac{1}{x^5}$ birbirinden çok farklı görünür. Oysa türev ve integral kuralları bu ifadeleri tek bir kalıpta, $x^{2/3}$ ve $x^{-5}$ biçiminde görmek ister. Benzer şekilde limit çözerken $\frac{\sqrt{x} - 2}{x - 4}$ gibi $0/0$ belirsizliklerini **eşlenik** ile rasyonelleştirerek sadeleştiririz. Üslü ve köklü çokluklar, cebirsel esnekliğin anahtarıdır.`,
      },
      {
        type: 'heading',
        text: 'Pozitif, Sıfır ve Negatif Tam Sayı Üsleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Pozitif $n \in \mathbb{N}$ için $a^n$, $a$ sayısının kendisiyle $n$ kez çarpımıdır. Peki $a^0 = 1$ ve $a^{-n} = 1/a^n$ tanımları keyfi midir? Hayır! $a^m / a^n = a^{m-n}$ kuralının bozulmamasını istersek, $a \neq 0$ için $m = n$ durumunda $1 = a^n/a^n = a^0$ ve $m = 0$ durumunda $1/a^n = a^0/a^n = a^{-n}$ olmak zorundadır.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Üslü İfadelerin Temel Kuralları',
        body: [
          String.raw`Pozitif reel $a, b$ sayıları ve $m, n \in \mathbb{Z}$ (ya da $r, s \in \mathbb{Q}$) için aşağıdaki dört özdeşlik her zaman geçerlidir. ($0^0$ belirsiz bir ifade olup bu bölümde tanımlanmaz.)`,
        ],
        latex: String.raw`\begin{aligned} a^m \cdot a^n &= a^{m+n}, & \frac{a^m}{a^n} &= a^{m-n} \quad (a \neq 0) \\ (a^m)^n &= a^{mn}, & (ab)^n &= a^n b^n \end{aligned}`,
      },
      {
        type: 'heading',
        text: '$n$-inci Dereceden Kök ve Çift Derece Uyarısı',
      },
      {
        type: 'paragraph',
        text: String.raw`$a \ge 0$ ve $n$ pozitif tam sayı olmak üzere, $n$-inci kuvveti $a$ olan **tek bir negatif olmayan** reel sayı vardır; bu sayıya $\sqrt[n]{a}$ denir. Örneğin $(-2)^2 = 4$ olsa da $\sqrt{4} = +2$ olarak tanımlanır, $-2$ değil! Çünkü karekök işareti daima pozitif (veya sıfır) kökü seçer.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Klasik Tuzak: $\\sqrt{x^2}$ Her Zaman $x$ Değildir',
        body: [
          String.raw`$x = -3$ için $\sqrt{(-3)^2} = \sqrt{9} = 3 = |-3|$ çıkar. Dolayısıyla $n$ çift bir doğal sayıysa $\sqrt[n]{a^n} = |a|$ yazmak zorundayız. $n$ tek ise negatif sayıların da tek reel kökü vardır (örneğin $\sqrt[3]{-8} = -2$) ve $\sqrt[n]{a^n} = a$ doğrudan geçerlidir.`,
        ],
        latex: String.raw`\sqrt[n]{a^n} = \begin{cases} |a|, & n \text{ çift} \\ a, & n \text{ tek} \end{cases}`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Köklü İfadelerin Özellikleri',
        body: [
          String.raw`$a, b \in \mathbb{R}^+$ ve $m, n \in \mathbb{N}^+$ için kök işlemleri çarpma, bölme ve iç içe kökte sade biçimde birleşir. Toplamada ise dikkat: genel olarak $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ (örneğin $\sqrt{9 + 16} = 5 \neq 3 + 4 = 7$).`,
        ],
        latex: String.raw`\begin{aligned} (\sqrt[n]{a})^n &= a, & \sqrt[n]{ab} &= \sqrt[n]{a}\,\sqrt[n]{b} \\ \sqrt[n]{\frac{a}{b}} &= \frac{\sqrt[n]{a}}{\sqrt[n]{b}} \;\;(b \neq 0), & \sqrt[m]{\sqrt[n]{a}} &= \sqrt[mn]{a} \end{aligned}`,
      },
      {
        type: 'heading',
        text: 'Rasyonel Üsler ve Sıralama',
      },
      {
        type: 'paragraph',
        text: String.raw`$a > 0$ ve $r = m/n$ ($n \in \mathbb{N}^+$, $m \in \mathbb{Z}$) için rasyonel üs $a^{m/n} = \sqrt[n]{a^m} = (\sqrt[n]{a})^m$ olarak tanımlanır. Önce kökü almak genellikle hesaplamayı küçültür: örneğin $8^{5/3} = (\sqrt[3]{8})^5 = 2^5 = 32$ hesaplamak, $\sqrt[3]{32768}$ bulmaktan çok daha hızlıdır.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Köklerin sıralamayı koruyup korumadığını kontrol etmek için kareler farkını kullanabiliriz: $0 < a < b$ iken $A = \sqrt{a} > 0$ ve $B = \sqrt{b} > 0$ diyelim. $B^2 - A^2 = (B - A)(B + A) = b - a > 0$ olup $B + A > 0$ olduğundan $B - A > 0$, yani $\sqrt{a} < \sqrt{b}$ elde edilir.`,
      },
      {
        type: 'heading',
        text: 'Paydayı Rasyonelleştirme ve Temel Özdeşlikler',
      },
      {
        type: 'paragraph',
        text: String.raw`Paydada köklü ifade varken toplama veya limit almak zordur. İki kare farkı ile küp farkı özdeşliklerini kullanarak pay ve paydayı **eşlenik** çarpanla genişletmek, kökü ortadan kaldırır.`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} (A - B)(A + B) &= A^2 - B^2 \quad \text{(kareköklü eşlenik)} \\ (A - B)(A^2 + AB + B^2) &= A^3 - B^3 \quad \text{(küpköklü eşlenik)} \\ (A + B)(A^2 - AB + B^2) &= A^3 + B^3 \end{aligned}`,
        caption: 'Rasyonelleştirme ve limit belirsizliklerinde kullanılan temel çarpanlara ayırma özdeşlikleri.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İki Sayının Karşılaştırmasında Pratik Kural ($0 < a < 1$)',
        body: [
          String.raw`$a > 1$ iken kuvvet arttıkça sayı büyür ($a < a^2 < a^3$), fakat $0 < a < 1$ iken bunun tam tersi olur: küçük bir pozitif kesri kendisiyle çarptıkça sayı sıfıra yaklaşır ($a^3 < a^2 < a < \sqrt{a} < 1$). Bu ayrım, kalkülüste karşılaştırma ve limit sorularında sıkça karşımıza çıkar.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t3-ex-01',
        title: 'Rasyonel Üslü İfadelerin Sadeleştirilmesi',
        problem: String.raw`$(32)^{-4/5} \cdot (16)^{3/4}$ ifadesinin değerini hesaplayınız.`,
        steps: [
          String.raw`Tabanları aynı asal taban olan $2$'nin kuvveti olarak yaz: $32 = 2^5$ ve $16 = 2^4$.`,
          String.raw`Kuvvetin kuvveti kuralını ($(a^m)^n = a^{mn}$) uygula: $(2^5)^{-4/5} \cdot (2^4)^{3/4} = 2^{-4} \cdot 2^3$.`,
          String.raw`Aynı tabanlı çarpma kuralını ($a^m a^n = a^{m+n}$) uygula: $2^{-4 + 3} = 2^{-1}$.`,
          String.raw`Negatif üs tanımını kullan: $2^{-1} = \frac{1}{2}$.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2}$.`,
      },
      {
        id: 'ch0-t3-ex-02',
        title: 'Köklü İfadede Eşlenik ve Rasyonelleştirme',
        problem: String.raw`$\dfrac{6}{\sqrt{5} - \sqrt{2}} - \sqrt{8}$ ifadesini paydası rasyonel olacak biçimde en sade haline getiriniz.`,
        steps: [
          String.raw`İlk terimin pay ve paydasını paydanın eşleniği olan $\sqrt{5} + \sqrt{2}$ ile çarp: $\dfrac{6(\sqrt{5} + \sqrt{2})}{(\sqrt{5} - \sqrt{2})(\sqrt{5} + \sqrt{2})}$.`,
          String.raw`İki kare farkı özdeşliğini paydada uygula: $(\sqrt{5})^2 - (\sqrt{2})^2 = 5 - 2 = 3$.`,
          String.raw`Sadeleştir: $\dfrac{6(\sqrt{5} + \sqrt{2})}{3} = 2\sqrt{5} + 2\sqrt{2}$.`,
          String.raw`İkinci terimde $\sqrt{8} = \sqrt{4 \cdot 2} = 2\sqrt{2}$ yaz ve çıkar: $(2\sqrt{5} + 2\sqrt{2}) - 2\sqrt{2} = 2\sqrt{5}$.`,
        ],
        finalAnswer: String.raw`$2\sqrt{5}$.`,
      },
      {
        id: 'ch0-t3-ex-03',
        title: 'Değişken İçeren Çift Dereceli Kök',
        problem: String.raw`$-2 < x < 3$ iken $\sqrt{x^2 + 4x + 4} + \sqrt{x^2 - 6x + 9}$ ifadesini sadeleştiriniz.`,
        steps: [
          String.raw`Kök içlerindeki üç terimlileri tam kare olarak tanı: $x^2 + 4x + 4 = (x + 2)^2$ ve $x^2 - 6x + 9 = (x - 3)^2$.`,
          String.raw`Çift derece kök kuralını ($\sqrt{u^2} = |u|$) uygula: $|x + 2| + |x - 3|$.`,
          String.raw`Verilen $-2 < x < 3$ aralığında işaretleri kontrol et: $x + 2 > 0$ ve $x - 3 < 0$.`,
          String.raw`Mutlak değerleri işaretlerine göre aç: $(x + 2) + (-(x - 3)) = x + 2 - x + 3 = 5$.`,
        ],
        finalAnswer: String.raw`$5$.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t3-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$\sqrt[3]{-0.027} + 27^{2/3} - 9^{-1/2}$ ifadesinin değerini bulunuz.`,
        hint: String.raw`$-0.027 = (-0.3)^3$ ve $27 = 3^3$, $9 = 3^2$ eşitliklerini kullanın.`,
        answer: String.raw`$\frac{251}{30}$ (veya $8.3\overline{6}$).`,
        steps: [
          String.raw`Tek dereceli kök kuralıyla $\sqrt[3]{-0.027} = -0.3 = -\frac{3}{10}$.`,
          String.raw`Rasyonel üs tanımıyla $27^{2/3} = (\sqrt[3]{27})^2 = 3^2 = 9$.`,
          String.raw`Negatif rasyonel üs tanımıyla $9^{-1/2} = \frac{1}{\sqrt{9}} = \frac{1}{3}$.`,
          String.raw`Ortak payda $30$'da topla: $-\frac{9}{30} + \frac{270}{30} - \frac{10}{30} = \frac{251}{30}$.`,
        ],
      },
      {
        id: 'ch0-t3-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\sqrt{\sqrt{12} - \sqrt{3}}$ ifadesini tek bir köklü ifade olarak en sade biçimde yazınız.`,
        hint: String.raw`$\sqrt{12} = 2\sqrt{3}$ yazıp içteki çıkarmayı yapın, sonra iç içe kök kuralını uygulayın.`,
        answer: String.raw`$\sqrt[4]{3}$ (veya $3^{1/4}$).`,
        steps: [
          String.raw`$\sqrt{12} = \sqrt{4 \cdot 3} = 2\sqrt{3}$ olduğundan iç kısım $2\sqrt{3} - \sqrt{3} = \sqrt{3}$ olur.`,
          String.raw`İfade $\sqrt{\sqrt{3}}$ biçimine döner.`,
          String.raw`İç içe kök kuralını ($\sqrt[m]{\sqrt[n]{a}} = \sqrt[mn]{a}$) uygula: $\sqrt[2 \cdot 2]{3} = \sqrt[4]{3}$.`,
        ],
      },
      {
        id: 'ch0-t3-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$x > 0$ ve $x \neq 8$ için $\dfrac{x - 8}{\sqrt[3]{x} - 2}$ kesrini paydası kökten kurtulacak şekilde sadeleştiriniz.`,
        hint: String.raw`$A = \sqrt[3]{x}$ ve $B = 2$ alarak $A^3 - B^3 = (A - B)(A^2 + AB + B^2)$ özdeşliğini kullanın.`,
        answer: String.raw`$\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4$.`,
        steps: [
          String.raw`$x = (\sqrt[3]{x})^3$ ve $8 = 2^3$ olduğu için payı küp farkı olarak yaz: $x - 8 = (\sqrt[3]{x} - 2)((\sqrt[3]{x})^2 + 2\sqrt[3]{x} + 4)$.`,
          String.raw`$x \neq 8$ olduğunda $\sqrt[3]{x} - 2 \neq 0$ olduğundan ortak çarpanı güvenle sadeleştir.`,
          String.raw`Kalan ifade $\sqrt[3]{x^2} + 2\sqrt[3]{x} + 4$ olur.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t4',
    chapterId: 'ch0',
    number: '0.4',
    title: 'İkinci Dereceden Denklem ve Eşitsizlikler',
    shortSummary: 'Diskriminant, kök-katsayı ilişkileri, işaret tablosu, rasyonel eşitsizlikler ve rasyonel kök teoremi.',
    pdfPages: 'Kitap s. 14–18',
    blocks: [
      {
        type: 'heading',
        text: 'Kalkülüste İşaret İncelemesi Neden Bu Kadar Kritik?',
      },
      {
        type: 'paragraph',
        text: String.raw`$\sqrt{x^2 - 5x + 6}$ fonksiyonunun tanım kümesini bulmak, bir fonksiyonun hangi aralıklarda artan veya azalan olduğunu türevle belirlemek ya da eğrinin yukarı/aşağı büküldüğünü görmek hep aynı beceriye dayanır: **bir cebirsel ifadenin hangi aralıklarda pozitif, hangilerinde negatif olduğunu bulmak**. Bunun başlangıcı ikinci dereceden denklemlerdir.`,
      },
      {
        type: 'heading',
        text: 'Kök Formülünü Ezberlemeden Türetmek: Tam Kareye Tamamlama',
      },
      {
        type: 'paragraph',
        text: String.raw`$a \neq 0$ olmak üzere $ax^2 + bx + c = 0$ denklemini çözmenin en doğal yolu $x$'i tek bir karenin içine toplamaktır. Her adımı izlersek meşhur diskriminantın nereden çıktığını kendimiz görürüz:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} ax^2 + bx + c &= 0 \\ x^2 + \frac{b}{a}x &= -\frac{c}{a} \quad \text{(her iki tarafı } a \neq 0 \text{ ile böl)} \\ x^2 + \frac{b}{a}x + \frac{b^2}{4a^2} &= \frac{b^2}{4a^2} - \frac{c}{a} \quad \text{(} x \text{ katsayısının yarısının karesini ekle)} \\ \left(x + \frac{b}{2a}\right)^2 &= \frac{b^2 - 4ac}{4a^2} \end{aligned}`,
        caption: 'Tam kareye tamamlama adımları ve diskriminantın ortaya çıkışı.',
      },
      {
        type: 'paragraph',
        text: String.raw`Eşitliğin sağ tarafındaki paya **diskriminant** denir ve $\Delta = b^2 - 4ac$ ile gösterilir. Sol taraftaki ifade bir reel sayının karesi olduğundan işaret bakımından negatif olamaz; bu yüzden denklemin reel kökü olup olmadığını doğrudan $\Delta$'nın işareti belirler. Her iki tarafın karekökünü alıp $x$'i yalnız bıraktığımızda kök formülünü elde ederiz.`,
      },
      {
        type: 'formula',
        latex: String.raw`x_{1,2} = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac`,
        caption: 'İkinci dereceden denklemin genel kök formülü ($\\Delta \\ge 0$ için reel kökler).',
      },
      {
        type: 'table',
        headers: ['Diskriminant', 'Reel Kök Sayısı', 'Çarpanlara Ayrılış', 'Parabolün $x$-ekseni Durumu'],
        rows: [
          [String.raw`$\Delta > 0$`, '2 farklı reel kök', String.raw`$a(x - x_1)(x - x_2)$`, 'Ekseni 2 farklı noktada keser'],
          [String.raw`$\Delta = 0$`, '1 çift (çakışık) reel kök', String.raw`$a(x - x_1)^2$`, 'Eksene teğettir'],
          [String.raw`$\Delta < 0$`, 'Reel kök yok', String.raw`$\mathbb{R}$'de çarpanlara ayrılmaz`, 'Ekseni kesmez (işaret sabit: $\\operatorname{sgn}(a)$)'],
        ],
        caption: 'Diskriminant işaretine göre kök sayısı ve geometrik yorum.',
      },
      {
        type: 'heading',
        text: 'Kök–Katsayı İlişkileri (Vieta Formülleri)',
      },
      {
        type: 'paragraph',
        text: String.raw`$\Delta \ge 0$ iken $ax^2 + bx + c = a(x - x_1)(x - x_2) = ax^2 - a(x_1 + x_2)x + ax_1 x_2$ eşitliğinde aynı dereceli terimlerin katsayılarını eşleştirirsek, kökleri tek tek hesaplamadan toplam ve çarpımlarını buluruz:`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Vieta Formülleri',
        body: [
          String.raw`$ax^2 + bx + c = 0$ ($a \neq 0$) denkleminin kökleri $x_1$ ve $x_2$ ise kökler toplamı ve çarpımı doğrudan katsayılardan okunur. (Bu ilişkiler karmaşık kökler için de geçerlidir.)`,
        ],
        latex: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 \cdot x_2 = \frac{c}{a}`,
      },
      {
        type: 'heading',
        text: 'İşaret Tablosunun Mantığı',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir polinom veya rasyonel ifadenin işareti neden sadece köklerde ve tanımsızlık noktalarında değişebilir? Çünkü iki ardışık kritik nokta arasında ifade sıfırlanmaz ve kopmaz; işaret değiştirmek için sıfırdan geçmesi gerekir. Bir $(x - r)^k$ çarpanından geçerken $k$ **tek** ise $(x - r)^k$ işaret değiştirir; $k$ **çift** ise kare gibi davrandığından daima pozitif kalır ve işaret **değişmez**.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'İşaret Tablosu Oluşturma Adımları',
        body: [
          String.raw`1. Eşitsizliğin bir tarafını sıfır yap ve diğer tarafı tek bir kesir (veya çarpım) olarak çarpanlara ayır.`,
          String.raw`2. Payı ve paydayı sıfır yapan tüm reel kökleri (kritik noktaları) katlılıklarıyla bulup küçükten büyüğe sayı doğrusuna diz. Paydayı sıfır yapan noktaları çift çizgiyle işaretle: bunlar **asla** çözüm kümesine dahil edilemez.`,
          String.raw`3. En sağdaki $(r_{\max}, \infty)$ aralığının işaretini, pay ve paydanın en yüksek dereceli terimlerinin (baş katsayılarının) işaret oranıyla belirle.`,
          String.raw`4. Sağdan sola doğru geçerken her tek katlı kökte işareti ters çevir, her çift katlı kökte işareti aynı bırak.`,
          String.raw`5. Eşitsizliğin yönüne göre istenen ($+$ veya $-$) aralıkları ve uygunsa dahil edilen pay köklerini birleştir.`,
        ],
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Rasyonel Eşitsizlikte İçler–Dışlar Çarpımı Yapılmaz',
        body: [
          String.raw`Örneğin $\frac{x + 1}{x - 2} > 1$ eşitsizliğinde iki tarafı $(x - 2)$ ile çarpmak büyük bir hatadır; çünkü $x - 2$'nin pozitif mi negatif mi olduğunu bilmiyoruz, negatifse yön değişmelidir. Doğru yol $1$'i sola atıp ortak paydada toplamaktır: $\frac{x + 1}{x - 2} - 1 = \frac{3}{x - 2} > 0 \implies x > 2$.`,
        ],
      },
      {
        type: 'heading',
        text: 'Yüksek Dereceli Polinomlar ve Gauss Rasyonel Kök Teoremi',
      },
      {
        type: 'paragraph',
        text: String.raw`Üçüncü veya daha yüksek dereceden bir polinomun işaret tablosunu kurmak için önce onu çarpanlara ayırmamız gerekir. Genel bir kübik formül pratik olmadığından, ilk rasyonel kökü yakalamak için **Gauss (Rasyonel Kök) Teoremi**ni kullanırız. Bir kök $r$ bulunduğunda polinom $(x - r)$ ile bölünür ve derece bir basamak düşürülür.`,
      },
      {
        type: 'callout',
        kind: 'theorem',
        title: 'Gauss Rasyonel Kök Teoremi',
        body: [
          String.raw`Tam sayı katsayılı $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0$ ($a_n \neq 0$, $a_0 \neq 0$) polinomunun aralarında asal $p/q$ ($q > 0$) şeklinde bir rasyonel kökü varsa, $p$ sayısı sabit terim $a_0$'ı tam böler ve $q$ sayısı baş katsayı $a_n$'yi tam böler.`,
          String.raw`**Özel durum (Mustafa Balcı, Teorem 0.7):** Baş katsayı $a_n = 1$ (monik polinom) ise $q = \pm 1$ olmak zorundadır; bu yüzden polinomun olası tüm rasyonel kökleri aslında tam sayıdır ve sabit terim $a_0$'ın tam bölenleri arasındadır.`,
        ],
        latex: String.raw`P\!\left(\frac{p}{q}\right) = 0 \implies p \mid a_0 \;\text{ ve }\; q \mid a_n`,
      },
      {
        type: 'paragraph',
        text: String.raw`Önemli bir incelik: Bu teorem "bu adayların hepsi köktür" demez; "rasyonel kök varsa mutlaka bu listede olmalıdır" der. Eğer listedeki hiçbir aday polinomu sıfırlamıyorsa, polinomun rasyonel kökü yoktur.`,
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'İşaret Değişmeyen Pozitif Çarpanlar',
        body: [
          String.raw`$\Delta < 0$ ve baş katsayısı pozitif olan bir üç terimli (örneğin $x^2 + x + 1$) her reel $x$ için daima pozitiftir. İşaret tablosunda kökü yoktur ve çarpımın/bölümün işaretini etkilemez.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t4-ex-01',
        title: 'Çift Katlı Kök ve Payda Kısıtı İçeren Rasyonel Eşitsizlik',
        problem: String.raw`$\dfrac{(x - 1)^2(x + 3)}{x^2 - 4} \le 0$ eşitsizliğinin çözüm kümesini bulunuz.`,
        steps: [
          String.raw`Paydayı iki kare farkıyla çarpanlara ayır: $\dfrac{(x - 1)^2(x + 3)}{(x - 2)(x + 2)} \le 0$.`,
          String.raw`Kritik noktaları katlılıklarıyla listele: $x = -3$ (pay, tek kat), $x = -2$ (payda, tek kat), $x = 1$ (pay, **çift kat**), $x = 2$ (payda, tek kat).`,
          String.raw`En sağ $(2, \infty)$ aralığının baş katsayı işaret oranı $(+)/(+) = +$ şeklindedir. Sağdan sola işaretler: $(2, \infty): +$; $(1, 2): -$; $(-2, 1): -$ (çift katlı $1$'de işaret değişmez!); $(-3, -2): +$; $(-\infty, -3): -$.`,
          String.raw`Eşitsizlik $\le 0$ olduğundan negatif aralıkları ve sıfır yapan pay köklerini ($x = -3$ ve özellikle **$x = 1$**) dahil et; paydayı sıfırlayan $-2$ ve $2$ hariçtir.`,
          String.raw`Birleştir: $(-\infty, -3] \cup (-2, 1] \cup [1, 2) = (-\infty, -3] \cup (-2, 2)$. (Dikkat: $1$ zaten $(-2, 2)$ içinde kalır.)`,
        ],
        finalAnswer: String.raw`Çözüm kümesi $(-\infty, -3] \cup (-2, 2)$'dir.`,
      },
      {
        id: 'ch0-t4-ex-02',
        title: 'İki Tarafı Bilinmeyenli Rasyonel Eşitsizlik',
        problem: String.raw`$\dfrac{2x - 1}{x + 2} \ge 1$ eşitsizliğini çözünüz.`,
        steps: [
          String.raw`İçler–dışlar çarpımı yapmadan $1$'i sol tarafa at: $\dfrac{2x - 1}{x + 2} - 1 \ge 0$.`,
          String.raw`Ortak paydada birleştir: $\dfrac{(2x - 1) - (x + 2)}{x + 2} \ge 0 \implies \dfrac{x - 3}{x + 2} \ge 0$.`,
          String.raw`Kritik noktalar: $x = -2$ (payda, hariç) ve $x = 3$ (pay, dahil).`,
          String.raw`Baş katsayı oranı $(+)/(+) = +$. İşaretler: $(-\infty, -2): +$, $(-2, 3): -$, $(3, \infty): +$.`,
          String.raw`Pozitif aralıkları ve pay kökü $3$'ü al.`,
        ],
        finalAnswer: String.raw`Çözüm kümesi $(-\infty, -2) \cup [3, \infty)$'dir.`,
      },
      {
        id: 'ch0-t4-ex-03',
        title: 'Gauss Rasyonel Kök Teoremi ile Kübik Denklem',
        problem: String.raw`$x^3 - 4x^2 + x + 6 = 0$ denkleminin tüm reel köklerini bulunuz.`,
        steps: [
          String.raw`Polinom monik ($a_3 = 1$) olduğundan Gauss Rasyonel Kök Teoremi'ne göre olası rasyonel kökler $a_0 = 6$'nın tam bölenleridir: $\{\pm 1, \pm 2, \pm 3, \pm 6\}$.`,
          String.raw`Küçük adayları dene: $P(1) = 1 - 4 + 1 + 6 = 4 \neq 0$; $P(-1) = -1 - 4 - 1 + 6 = 0$. Demek ki $x_1 = -1$ bir köktür ve $(x + 1)$ bir çarpandır.`,
          String.raw`Polinom bölmesi (veya gruplama) uygula: $x^3 - 4x^2 + x + 6 = (x + 1)(x^2 - 5x + 6)$.`,
          String.raw`Kalan ikinci dereceden çarpanı ayır: $x^2 - 5x + 6 = (x - 2)(x - 3)$.`,
          String.raw`Tüm kökleri listele: $(x + 1)(x - 2)(x - 3) = 0 \implies x \in \{-1, 2, 3\}$.`,
        ],
        finalAnswer: String.raw`Denklemin reel kökleri $-1, 2$ ve $3$'tür.`,
      },
      {
        id: 'ch0-t4-ex-04',
        title: 'Parametreli Kök–Katsayı (Vieta) ve Diskriminant Analizi',
        problem: String.raw`$x^2 - (m + 1)x + (m + 4) = 0$ denkleminin farklı iki pozitif reel kökü olması için $m$ hangi aralıkta olmalıdır?`,
        steps: [
          String.raw`İki **farklı reel kök** şartı: $\Delta > 0$. $\Delta = (m + 1)^2 - 4(m + 4) = m^2 + 2m + 1 - 4m - 16 = m^2 - 2m - 15 > 0$.`,
          String.raw`Çarpanlara ayır: $(m - 5)(m + 3) > 0 \implies m \in (-\infty, -3) \cup (5, \infty)$.`,
          String.raw`İki kökün de **pozitif** olması için Vieta formüllerine göre toplam ve çarpım pozitif olmalıdır: $x_1 + x_2 = m + 1 > 0 \implies m > -1$ ve $x_1 x_2 = m + 4 > 0 \implies m > -4$.`,
          String.raw`Üç koşulun kesişimini al: $((-\infty, -3) \cup (5, \infty)) \cap (-1, \infty) \cap (-4, \infty) = (5, \infty)$.`,
        ],
        finalAnswer: String.raw`$m \in (5, \infty)$ aralığında olmalıdır.`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t4-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$x^2 - 5x + 6 < 0$ eşitsizliğini işaret tablosuyla çözünüz.`,
        hint: String.raw`Sol tarafı $(x - 2)(x - 3)$ biçiminde çarpanlara ayırıp kökler arasındaki işareti inceleyin.`,
        answer: String.raw`Çözüm kümesi $(2, 3)$ açık aralığıdır.`,
        steps: [
          String.raw`Çarpanlara ayır: $(x - 2)(x - 3) < 0$. Kökler $x = 2$ ve $x = 3$'tür.`,
          String.raw`Baş katsayı $+1 > 0$ olduğundan sağdan sola işaretler: $(3, \infty): +$, $(2, 3): -$, $(-\infty, 2): +$.`,
          String.raw`Kesin negatif aralık istendiği için uç noktalar hariç $(2, 3)$ alınır.`,
        ],
      },
      {
        id: 'ch0-t4-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$\dfrac{x^2 + 1}{x^2 - 9} \le 0$ eşitsizliğinin çözüm kümesini bulunuz.`,
        hint: String.raw`Paydaki $x^2 + 1$ ifadesinin reel kökü var mıdır? İşareti nedir?`,
        answer: String.raw`Çözüm kümesi $(-3, 3)$ açık aralığıdır.`,
        steps: [
          String.raw`Her $x \in \mathbb{R}$ için $x^2 \ge 0$ olduğundan $x^2 + 1 \ge 1 > 0$'dır; pay daima pozitiftir ve kökü yoktur.`,
          String.raw`Bu nedenle kesrin işareti yalnızca paydanın ($x^2 - 9 = (x - 3)(x + 3)$) işaretine bağlıdır; ayrıca kesir hiçbir zaman sıfır olamaz.`,
          String.raw`Payda kökleri $-3$ ve $3$ hariç olup işaret tablosundan $(-3, 3)$ aralığında negatiftir.`,
        ],
      },
      {
        id: 'ch0-t4-try-03',
        difficulty: 'Orta',
        prompt: String.raw`$2x^3 - 3x^2 - 8x - 3 = 0$ denkleminin tüm rasyonel köklerini Gauss Rasyonel Kök Teoremi yardımıyla bulunuz.`,
        hint: String.raw`Olası adaylar $p \mid (-3)$ ve $q \mid 2$ olduğundan $\{\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}\}$ kümesindedir.`,
        answer: String.raw`Kökler $-\frac{1}{2}, -1$ ve $3$'tür.`,
        steps: [
          String.raw`$a_0 = -3$ bölenleri $\{\pm 1, \pm 3\}$, $a_3 = 2$ pozitif bölenleri $\{1, 2\}$. Adaylar: $\pm 1, \pm 3, \pm \frac{1}{2}, \pm \frac{3}{2}$.`,
          String.raw`Dene: $P(-1) = -2 - 3 + 8 - 3 = 0$, yani $x = -1$ köktür.`,
          String.raw`Polinomu $(x + 1)$ ile böl: $2x^3 - 3x^2 - 8x - 3 = (x + 1)(2x^2 - 5x - 3)$.`,
          String.raw`İkinci dereceden çarpanı ayır: $2x^2 - 5x - 3 = (2x + 1)(x - 3) = 0 \implies x = -\frac{1}{2}$ veya $x = 3$.`,
        ],
      },
      {
        id: 'ch0-t4-try-04',
        difficulty: 'İleri',
        prompt: String.raw`$\dfrac{x^2 - 4x + 4}{x^2 - 5x + 6} \ge 0$ eşitsizliğini sağlayan en küçük pozitif tam sayılar kümesini ve genel çözüm kümesini bulunuz.`,
        hint: String.raw`Pay $(x - 2)^2$ tam karesidir; fakat $x = 2$ paydayı da sıfırlıyor mu, mutlaka kontrol edin!`,
        answer: String.raw`Çözüm kümesi $(-\infty, 2) \cup (3, \infty)$'dir; en küçük pozitif tam sayı $1$'dir.`,
        steps: [
          String.raw`Pay ve paydayı çarpanlara ayır: $\dfrac{(x - 2)^2}{(x - 2)(x - 3)} \ge 0$.`,
          String.raw`**Kritik tanım koşulu:** Paydayı sıfırlayan $x = 2$ ve $x = 3$ değerleri **tanımsızdır** ve çözüm kümesinde kesinlikle bulunamaz.`,
          String.raw`$x \neq 2$ şartıyla bir $(x - 2)$ çarpanını sadeleştir: $\dfrac{x - 2}{x - 3} \ge 0$ ($x \neq 2$).`,
          String.raw`İşaret tablosu: $(-\infty, 2): +$, $(2, 3): -$, $(3, \infty): +$. $x = 2$ paydada da sıfır olduğundan hariç bırakılır; sonuç $(-\infty, 2) \cup (3, \infty)$ (en küçük pozitif tam sayı $1$).`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t5',
    chapterId: 'ch0',
    number: '0.5',
    title: 'Doğrunun Analitik İncelenmesi',
    shortSummary: 'İki nokta arası uzaklık, eğim, doğru denklemleri, paralellik-diklik ve noktanın doğruya uzaklığı.',
    pdfPages: 'Kitap s. 19–28',
    blocks: [
      {
        type: 'heading',
        text: 'Türevden Önce Doğruyu Neden İyi Tanımalıyız?',
      },
      {
        type: 'paragraph',
        text: String.raw`Diferansiyel kalkülüsün temel fikri şudur: yeterince yakından bakıldığında eğri bir grafik, küçük bir **doğru parçası** gibi görünür. Bu doğruya teğet doğrusu, eğimine de türev diyeceğiz. Dolayısıyla iki nokta arasındaki uzaklık, eğim ve doğru denklemleri, ilerideki tüm teğet ve normal sorularının doğrudan alfabesidir.`,
      },
      {
        type: 'heading',
        text: 'İki Nokta Arası Uzaklık ve Orta Nokta',
      },
      {
        type: 'paragraph',
        text: String.raw`Düzlemde $A(x_1, y_1)$ ve $B(x_2, y_2)$ noktaları verildiğinde, $A$'dan yatay ve $B$'den dikey çizgiler çekerek dik kenarları $|x_2 - x_1|$ ve $|y_2 - y_1|$ olan bir dik üçgen oluştururuz. Pisagor teoremi doğrudan uzaklık formülünü üretir. Bu iki noktanın **orta noktası** ise koordinatların aritmetik ortalamasıdır.`,
      },
      {
        type: 'formula',
        latex: String.raw`|AB| = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}, \qquad M = \left(\frac{x_1 + x_2}{2},\; \frac{y_1 + y_2}{2}\right)`,
        caption: 'Pisagor teoreminden türetilen uzaklık ve orta nokta formülleri.',
      },
      {
        type: 'heading',
        text: 'Eğim ve Doğru Denklemleri',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir doğrunun yatayla ($x$-ekseninin pozitif yönüyle) yaptığı $\alpha \in [0, \pi)$ açısına **eğim açısı**, bu açının tanjantına ise **eğim** ($m = \tan\alpha$) denir. İki nokta verildiğinde dikey değişimin yatay değişime oranı bize eğimi verir. Yatay doğrularda $\Delta y = 0$ olduğundan $m = 0$'dır; dikey ($x = c$) doğrularda $\Delta x = 0$ olduğundan eğim **tanımsızdır**.`,
      },
      {
        type: 'diagram',
        diagramId: 'line-slope-distance',
        caption: String.raw`İki nokta arasındaki $\Delta x = x_2 - x_1$, $\Delta y = y_2 - y_1$ farklarından eğim $m = \tan\alpha$ ve uzaklık $|AB|$ bağıntıları.`,
      },
      {
        type: 'table',
        headers: ['Biçim', 'Denklem', 'Ne Zaman Kullanılır?'],
        rows: [
          ['Eğim ve bir nokta', String.raw`$y - y_1 = m(x - x_1)$`, String.raw`Teğet denklemlerinde en sık kullanılan biçim`],
          ['Eğim ve $y$-keseni', String.raw`$y = mx + n$`, String.raw`Eğim ve eksen kesimini doğrudan okumak için`],
          ['İki nokta', String.raw`$\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}$`, String.raw`$A(x_1, y_1)$ ve $B(x_2, y_2)$ ($x_1 \neq x_2$) verildiğinde`],
          ['Eksen kesenleri', String.raw`$\frac{x}{p} + \frac{y}{q} = 1$`, String.raw`Doğru $(p, 0)$ ve $(0, q)$ noktalarından geçtiğinde`],
          ['Genel (kapalı) biçim', String.raw`$ax + by + c = 0$`, String.raw`Uzaklık formülleri ve dikey doğrular dahil tüm doğrular`],
        ],
        caption: 'Doğru denkleminin eşdeğer yazılış biçimleri.',
      },
      {
        type: 'heading',
        text: 'Paralellik ve Diklik Koşulu',
      },
      {
        type: 'paragraph',
        text: String.raw`Eğimleri $m_1$ ve $m_2$ olan (dikey olmayan) iki doğrunun **paralel** olması eğim açılarının eşit olmasına, yani $m_1 = m_2$ koşuluna denktir. Peki **dik** olduklarında neden $m_1 \cdot m_2 = -1$ çıkar? İlk doğrunun eğim açısı $\alpha$ ise dik doğrunun açısı $\alpha + 90^\circ$'dir. Birim çember veya dik üçgen döndürmesiyle $\tan(\alpha + 90^\circ) = -\cot\alpha = -\frac{1}{\tan\alpha}$ bulunur; çarpınca $m_1 \cdot m_2 = -1$ elde edilir.`,
      },
      {
        type: 'callout',
        kind: 'rule',
        title: 'İki Doğrunun Birbirine Göre Durumları',
        body: [
          String.raw`$d_1 : a_1 x + b_1 y + c_1 = 0$ ve $d_2 : a_2 x + b_2 y + c_2 = 0$ doğruları için:`,
          String.raw`1. **Paralel:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ (eğimler eşit: $m_1 = m_2$).`,
          String.raw`2. **Çakışık:** $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ (aynı doğru).`,
          String.raw`3. **Kesişen:** $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$. Özel olarak **dik kesişme** şartı $a_1 a_2 + b_1 b_2 = 0$'dır (dikey olmayanlarda $m_1 \cdot m_2 = -1$).`,
        ],
      },
      {
        type: 'heading',
        text: 'Bir Noktanın Bir Doğruya Uzaklığı',
      },
      {
        type: 'paragraph',
        text: String.raw`Düzlemde bir $A(x_0, y_0)$ noktasının $d : ax + by + c = 0$ doğrusuna uzaklığı denildiğinde, sonsuz doğru parçası arasından **en kısa** olanı, yani $A$'dan $d$'ye indirilen $[AH]$ dikmesinin uzunluğunu anlarız. $AH$ dikmesinin eğimi $b/a$ (doğrunun eğimi $-a/b$'ye dik) olduğundan dikmenin denklemi $y - y_0 = \frac{b}{a}(x - x_0)$ olur. Bu dikmeyi $d$ ile kesiştirip $H$ noktasını bularak $|AH|$ uzaklığını hesapladığımızda (Mustafa Balcı, s. 25) aşağıdaki klasik formüle ulaşırız:`,
      },
      {
        type: 'formula',
        latex: String.raw`\ell = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}`,
        caption: String.raw`$A(x_0, y_0)$ noktasının $ax + by + c = 0$ doğrusuna olan dik uzaklığı.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Aynı formül iki paralel doğru arasındaki uzaklığı da hemen verir: $ax + by + c_1 = 0$ üzerindeki herhangi bir $(x_0, y_0)$ noktası için $ax_0 + by_0 = -c_1$ olduğundan, bu noktanın $ax + by + c_2 = 0$ doğrusuna uzaklığı $\ell = \dfrac{|-c_1 + c_2|}{\sqrt{a^2 + b^2}} = \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$ bulunur.`,
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Paralel Doğru Uzaklığında Katsayı Eşitleme Şartı',
        body: [
          String.raw`İki paralel doğru $3x - 4y + 10 = 0$ ve $6x - 8y - 5 = 0$ biçiminde verildiyse formülü doğrudan uygulamayın! Önce $x$ ve $y$'nin katsayılarını aynı yapın ($6x - 8y + 20 = 0$ ve $6x - 8y - 5 = 0$), sonra $\ell = \frac{|20 - (-5)|}{\sqrt{6^2 + (-8)^2}} = \frac{25}{10} = 2.5$ hesaplayın.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t5-ex-01',
        title: 'Dik Doğrunun Denklemi',
        problem: String.raw`$A(2, -1)$ noktasından geçen ve $y = 2x - 3$ doğrusuna dik olan doğrunun denklemini bulunuz.`,
        steps: [
          String.raw`Verilen doğrunun eğimini $y = mx + n$ biçiminden oku: $m_1 = 2$.`,
          String.raw`Diklik koşulunu ($m_1 \cdot m_2 = -1$) uygula: $2 \cdot m_2 = -1 \implies m_2 = -\frac{1}{2}$.`,
          String.raw`Eğimi ve bir noktası bilinen doğru denklemini ($y - y_1 = m(x - x_1)$) kullan: $y - (-1) = -\frac{1}{2}(x - 2)$.`,
          String.raw`Düzenle: $y + 1 = -\frac{1}{2}x + 1 \implies y = -\frac{1}{2}x$ (veya $x + 2y = 0$).`,
        ],
        finalAnswer: String.raw`$y = -\frac{1}{2}x$ (kapalı biçimde $x + 2y = 0$).`,
      },
      {
        id: 'ch0-t5-ex-02',
        title: 'Üçgenin Alanı: İki Nokta Doğrusu ve Nokta–Doğru Uzaklığı',
        problem: String.raw`Köşeleri $A(-4, 6)$, $B(1, 1)$ ve $C(-7, 7)$ olan üçgenin alanını hesaplayınız.`,
        steps: [
          String.raw`$BC$ kenarını taban seçelim. İki nokta arası uzaklık formülüyle $|BC| = \sqrt{(-7 - 1)^2 + (7 - 1)^2} = \sqrt{64 + 36} = \sqrt{100} = 10$ br.`,
          String.raw`$BC$ doğrusunun denklemini iki nokta formülüyle yaz: $\frac{y - 1}{7 - 1} = \frac{x - 1}{-7 - 1} \implies \frac{y - 1}{6} = \frac{x - 1}{-8} \implies -8y + 8 = 6x - 6 \implies 3x + 4y - 7 = 0$.`,
          String.raw`$A(-4, 6)$ köşesinden $BC$ doğrusuna inen yükseklik $h$, noktanın doğruya uzaklığıdır: $h = \dfrac{|3(-4) + 4(6) - 7|}{\sqrt{3^2 + 4^2}} = \dfrac{|-12 + 24 - 7|}{5} = \dfrac{5}{5} = 1$ br.`,
          String.raw`Üçgen alan formülünü uygula: $\text{Alan}(\triangle ABC) = \frac{1}{2} \cdot |BC| \cdot h = \frac{1}{2} \cdot 10 \cdot 1 = 5\text{ br}^2$.`,
        ],
        finalAnswer: String.raw`$5\text{ br}^2$.`,
      },
      {
        id: 'ch0-t5-ex-03',
        title: 'Paralel İki Doğru Arasındaki Uzaklık',
        problem: String.raw`$4x - 3y + 15 = 0$ ve $8x - 6y + 25 = 0$ paralel doğruları arasındaki uzaklığı bulunuz.`,
        steps: [
          String.raw`$x$ ve $y$ katsayılarını eşitlemek için ilk denklemi $2$ ile çarp: $8x - 6y + 30 = 0$.`,
          String.raw`İkinci denklem $8x - 6y + 25 = 0$ olduğundan artık ortak katsayılar $a = 8, b = -6$, sabitler $c_1 = 30, c_2 = 25$'tir.`,
          String.raw`Paralel doğru uzaklık formülünü uygula: $\ell = \dfrac{|c_1 - c_2|}{\sqrt{a^2 + b^2}} = \dfrac{|30 - 25|}{\sqrt{8^2 + (-6)^2}} = \dfrac{5}{\sqrt{64 + 36}} = \dfrac{5}{10} = \frac{1}{2}$ br.`,
        ],
        finalAnswer: String.raw`$\frac{1}{2}$ birim ($0.5$ br).`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t5-try-01',
        difficulty: 'Temel',
        prompt: String.raw`$A(1, 3)$ ve $B(2, 5)$ noktalarından geçen doğrunun denklemini ve $x$-eksenini kestiği noktayı bulunuz.`,
        hint: String.raw`Önce eğimi hesaplayın, ardından $x$-ekseni üzerinde $y = 0$ olduğunu kullanın.`,
        answer: String.raw`Doğru: $y = 2x + 1$; $x$-eksenini $\left(-\frac{1}{2}, 0\right)$ noktasında keser.`,
        steps: [
          String.raw`Eğim: $m = \frac{5 - 3}{2 - 1} = 2$.`,
          String.raw`Nokta-eğim denklemi: $y - 3 = 2(x - 1) \implies y = 2x + 1$.`,
          String.raw`$x$-ekseni kesiminde $y = 0$ yaz: $0 = 2x + 1 \implies x = -\frac{1}{2}$, nokta $\left(-\frac{1}{2}, 0\right)$.`,
        ],
      },
      {
        id: 'ch0-t5-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$A(2, -1)$ noktasının $4x + 3y + 10 = 0$ doğrusuna olan uzaklığını bulunuz.`,
        hint: String.raw`$\ell = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}$ formülünde $(x_0, y_0) = (2, -1)$ koyun.`,
        answer: String.raw`$3$ birim.`,
        steps: [
          String.raw`Payı hesapla: $|4(2) + 3(-1) + 10| = |8 - 3 + 10| = |15| = 15$.`,
          String.raw`Paydayı hesapla: $\sqrt{4^2 + 3^2} = \sqrt{16 + 9} = 5$.`,
          String.raw`Oranla: $\ell = \frac{15}{5} = 3$ birim.`,
        ],
      },
      {
        id: 'ch0-t5-try-03',
        difficulty: 'İleri',
        prompt: String.raw`$A(3, 5)$ noktasının $y = -x + 2$ doğrusuna en yakın noktasının koordinatlarını bulunuz.`,
        hint: String.raw`En yakın nokta, $A$'dan doğruya indirilen dikmenin doğruyu kestiği noktadır.`,
        answer: String.raw`$H(0, 2)$.`,
        steps: [
          String.raw`Verilen doğrunun eğimi $m_1 = -1$ olduğundan dik doğrunun eğimi $m_2 = 1$'dir.`,
          String.raw`$A(3, 5)$'ten geçen $m_2 = 1$ eğimli dikme denklemi: $y - 5 = 1(x - 3) \implies y = x + 2$.`,
          String.raw`İki doğruyu ortak çöz: $x + 2 = -x + 2 \implies 2x = 0 \implies x = 0$. Yerine koyunca $y = 2$.`,
        ],
      },
    ],
  },
  {
    id: 'ch0-t6',
    chapterId: 'ch0',
    number: '0.6',
    title: 'Çemberin Analitik İncelenmesi',
    shortSummary: 'Standart ve genel çember denklemleri, merkez-yarıçap bulma ve doğru-çember ilişkisi.',
    pdfPages: 'Kitap s. 29–31',
    blocks: [
      {
        type: 'heading',
        text: 'Uzaklık Formülünden Çembere',
      },
      {
        type: 'paragraph',
        text: String.raw`Düzlemde sabit bir $M(a, b)$ noktasına eşit ve $r > 0$ uzaklıkta bulunan tüm $P(x, y)$ noktalarının geometrik yerine **çember** denir. Bu cümleyi matematik diline çevirmek için bir önceki konunun uzaklık formülü yeterlidir: $|PM| = r$.`,
      },
      {
        type: 'formula',
        latex: String.raw`\sqrt{(x - a)^2 + (y - b)^2} = r \iff (x - a)^2 + (y - b)^2 = r^2`,
        caption: String.raw`Merkezi $M(a, b)$, yarıçapı $r$ olan çemberin standart denklemi.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Merkez orijindeyse ($a = b = 0$) $x^2 + y^2 = r^2$ denklemini elde ederiz (buna **merkezil çember** denir). Özel olarak $r = 1$ alındığında ortaya çıkan $x^2 + y^2 = 1$ **birim çember**i, bir sonraki bölümde trigonometrik fonksiyonları tanımlayacağımız sahnedir.`,
      },
      {
        type: 'heading',
        text: 'Genel Denklem ve Tam Kareye Tamamlama',
      },
      {
        type: 'paragraph',
        text: String.raw`Standart denklemdeki kareleri açtığımızda $x^2 + y^2 - 2ax - 2by + (a^2 + b^2 - r^2) = 0$ elde ederiz. Kısaltmak amacıyla $D = -2a$, $E = -2b$ ve $F = a^2 + b^2 - r^2$ dersek **genel çember denklemi** ortaya çıkar: $x^2 + y^2 + Dx + Ey + F = 0$.`,
      },
      {
        type: 'paragraph',
        text: String.raw`Tersine, genel denklem verildiğinde merkez ve yarıçapı ezberlemek zorunda değiliz; $x$'li ve $y$'li terimleri **tam kareye tamamladığımızda** formül kendiliğinden çıkar:`,
      },
      {
        type: 'formula',
        latex: String.raw`\begin{aligned} \left(x + \frac{D}{2}\right)^2 + \left(y + \frac{E}{2}\right)^2 &= \frac{D^2}{4} + \frac{E^2}{4} - F = \frac{D^2 + E^2 - 4F}{4} \\ M(a, b) = \left(-\frac{D}{2},\; -\frac{E}{2}\right), &\qquad r = \frac{1}{2}\sqrt{D^2 + E^2 - 4F} \end{aligned}`,
        caption: 'Tam kareye tamamlama ile genel çember denkleminden merkez ve yarıçap elde edilişi.',
      },
      {
        type: 'callout',
        kind: 'warning',
        title: 'Her $x^2 + y^2 + Dx + Ey + F = 0$ Bir Çember Belirtmez',
        body: [
          String.raw`Sağ taraftaki $D^2 + E^2 - 4F$ işaretine dikkat edilmelidir:`,
          String.raw`• $D^2 + E^2 - 4F > 0$ ise denklem gerçek bir **çember** belirtir.`,
          String.raw`• $D^2 + E^2 - 4F = 0$ ise yarıçap sıfırdır; denklem yalnızca $M(-D/2, -E/2)$ **tek noktasını** verir.`,
          String.raw`• $D^2 + E^2 - 4F < 0$ ise karelerin toplamı negatif olamayacağından reel düzlemde **boş küme** ($\varnothing$) belirtir.`,
          String.raw`Ayrıca $x^2$ ve $y^2$ katsayıları $1$ değilse (ama birbirine eşit ve sıfırdan farklıysa) önce denklemi o katsayıya bölün; $xy$ terimi içeren ikinci dereceden bir denklem ise çember değildir.`,
        ],
      },
      {
        type: 'heading',
        text: 'Doğru ile Çemberin Birbirine Göre Durumu',
      },
      {
        type: 'paragraph',
        text: String.raw`Bir doğruyla bir çemberin kesişip kesişmediğini anlamak için uzun uzun ortak çözüm yapmaya çoğu zaman gerek yoktur. Çemberin merkezinin $M(a, b)$ doğruya olan dik uzaklığını $\ell = \frac{|Aa + Bb + C|}{\sqrt{A^2 + B^2}}$ hesaplayıp yarıçap $r$ ile karşılaştırmamız yeterlidir.`,
      },
      {
        type: 'diagram',
        diagramId: 'circle-tangent',
        caption: String.raw`Merkezin doğruya uzaklığı $\ell$ ile yarıçap $r$ karşılaştırması: teğet durumunda ($\ell = r$) yarıçap teğete diktir.`,
      },
      {
        type: 'table',
        headers: ['Mesafe Koşulu', 'Ortak Nokta Sayısı', 'Geometrik Durum'],
        rows: [
          [String.raw`$\ell < r$`, '2 farklı nokta', 'Doğru çemberi keser (kiriş/kesen)'],
          [String.raw`$\ell = r$`, '1 nokta', 'Doğru çembere teğettir (yarıçap teğete diktir)'],
          [String.raw`$\ell > r$`, '0 nokta', 'Doğru çemberi kesmez (ayrık)'],
        ],
        caption: 'Doğru–çember bağıl konumu.',
      },
      {
        type: 'callout',
        kind: 'note',
        title: 'Teğet ve Kiriş İpuçları',
        body: [
          String.raw`Bir çemberin dışındaki bir $d$ doğrusuna **en yakın noktası**, merkezden doğruya indirilen dikmenin çemberi kestiği noktadır; bu en kısa uzaklık $\ell - r$'dir (en uzak nokta $\ell + r$ mesafededir).`,
          String.raw`Bir doğru çemberden $k$ uzunluğunda bir kiriş ayırıyorsa, merkezden kirişe inen dikme kirişi ortalar ve Pisagor teoremiyle $r^2 = \ell^2 + (k/2)^2$ bağıntısı kurulur.`,
        ],
      },
    ],
    workedExamples: [
      {
        id: 'ch0-t6-ex-01',
        title: 'Genel Denklemden Merkez, Yarıçap ve En Yakın Nokta',
        problem: String.raw`$x^2 + y^2 + 2x - 4y - 11 = 0$ çemberinin $3x - 4y - 19 = 0$ doğrusuna en yakın noktasının bu doğruya uzaklığını bulunuz.`,
        steps: [
          String.raw`Tam kareye tamamla: $(x^2 + 2x) + (y^2 - 4y) = 11 \implies (x + 1)^2 - 1 + (y - 2)^2 - 4 = 11 \implies (x + 1)^2 + (y - 2)^2 = 16$.`,
          String.raw`Standart denklemden merkezi $M(-1, 2)$ ve yarıçapı $r = \sqrt{16} = 4$ oku.`,
          String.raw`Merkezin doğruya uzaklığını hesapla: $\ell = \dfrac{|3(-1) - 4(2) - 19|}{\sqrt{3^2 + (-4)^2}} = \dfrac{|-3 - 8 - 19|}{5} = \dfrac{30}{5} = 6$ br.`,
          String.raw`$\ell = 6 > r = 4$ olduğundan doğru çemberin dışındadır; en yakın uzaklık $\ell - r = 6 - 4 = 2$ br olur.`,
        ],
        finalAnswer: String.raw`$2$ birim.`,
      },
      {
        id: 'ch0-t6-ex-02',
        title: 'Teğetlik Koşulundan Parametre Bulma',
        problem: String.raw`$y = 4$ doğrusunun $x^2 + y^2 - 6x + 1 - m = 0$ çemberine teğet olması için $m$ kaç olmalıdır?`,
        steps: [
          String.raw`Genel denklemden $D = -6, E = 0, F = 1 - m$ oku. Merkez: $M\!\left(-\frac{-6}{2}, -\frac{0}{2}\right) = M(3, 0)$.`,
          String.raw`$M(3, 0)$ merkezinin yatay $y - 4 = 0$ doğrusuna uzaklığı $\ell = |0 - 4| = 4$ br.`,
          String.raw`Teğetlik şartı gereği $r = \ell = 4$ olmalıdır.`,
          String.raw`Yarıçap formülünü kur: $\frac{1}{2}\sqrt{(-6)^2 + 0^2 - 4(1 - m)} = 4 \implies \sqrt{32 + 4m} = 8$.`,
          String.raw`Her iki tarafın karesini al: $32 + 4m = 64 \implies 4m = 32 \implies m = 8$.`,
        ],
        finalAnswer: String.raw`$m = 8$.`,
      },
      {
        id: 'ch0-t6-ex-03',
        title: 'Merkez ve Üzerindeki Noktadan Teğet Denklemi',
        problem: String.raw`Merkezi $M(-1, 5)$ olan çemberin üzerindeki $P(3, 1)$ noktasından çizilen teğetin denklemini bulunuz.`,
        steps: [
          String.raw`Değme noktasında yarıçap ($MP$) teğete diktir. Önce $MP$ doğrusunun eğimini bul: $m_{MP} = \frac{1 - 5}{3 - (-1)} = \frac{-4}{4} = -1$.`,
          String.raw`Diklik koşuluyla ($m_{MP} \cdot m_t = -1$) teğet eğimi: $m_t = 1$.`,
          String.raw`$P(3, 1)$ noktasından geçen ve eğimi $1$ olan doğru denklemini yaz: $y - 1 = 1(x - 3) \implies y = x - 2$.`,
        ],
        finalAnswer: String.raw`$y = x - 2$ (veya $x - y - 2 = 0$).`,
      },
    ],
    tryIt: [
      {
        id: 'ch0-t6-try-01',
        difficulty: 'Temel',
        prompt: String.raw`Merkezi $M(2, -1)$ olan ve $P(5, 3)$ noktasından geçen çemberin standart denklemini yazınız.`,
        hint: String.raw`Yarıçap $r = |MP|$ uzaklık formülüyle bulunur.`,
        answer: String.raw`$(x - 2)^2 + (y + 1)^2 = 25$.`,
        steps: [
          String.raw`Uzaklık formülüyle $r^2 = (5 - 2)^2 + (3 - (-1))^2 = 3^2 + 4^2 = 9 + 16 = 25$.`,
          String.raw`Standart denklem $(x - a)^2 + (y - b)^2 = r^2$ içinde yerine koy: $(x - 2)^2 + (y + 1)^2 = 25$.`,
        ],
      },
      {
        id: 'ch0-t6-try-02',
        difficulty: 'Orta',
        prompt: String.raw`$x^2 + y^2 - 4x + 10y + 20 = 0$ çemberinin merkez koordinatlarını ve yarıçapını bulunuz.`,
        hint: String.raw`Hem $(x^2 - 4x)$ hem de $(y^2 + 10y)$ gruplarını tam kareye tamamlayın.`,
        answer: String.raw`Merkez $M(2, -5)$ ve yarıçap $r = 3$.`,
        steps: [
          String.raw`Grupla ve tam kareye tamamla: $(x^2 - 4x + 4) + (y^2 + 10y + 25) = -20 + 4 + 25$.`,
          String.raw`Düzenle: $(x - 2)^2 + (y + 5)^2 = 9$.`,
          String.raw`Standart biçimden merkez $M(2, -5)$ ve yarıçap $r = \sqrt{9} = 3$ okunur.`,
        ],
      },
      {
        id: 'ch0-t6-try-03',
        difficulty: 'İleri',
        prompt: String.raw`Merkezi orijinde olan ve $3x - 4y + 10 = 0$ doğrusuna teğet olan çemberin denklemini yazınız.`,
        hint: String.raw`Orijin $(0, 0)$ noktasının teğet doğrusuna uzaklığı yarıçapı verir.`,
        answer: String.raw`$x^2 + y^2 = 4$.`,
        steps: [
          String.raw`Merkez $M(0, 0)$ olduğundan teğetlik şartı $r = \ell = \dfrac{|3(0) - 4(0) + 10|}{\sqrt{3^2 + (-4)^2}} = \dfrac{10}{5} = 2$.`,
          String.raw`Merkezil çember denkleminde ($x^2 + y^2 = r^2$) yerine koy: $x^2 + y^2 = 4$.`,
        ],
      },
    ],
  },
];
