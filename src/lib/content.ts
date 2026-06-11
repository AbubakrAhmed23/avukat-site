/**
 * Site içerik verisi — navigasyon, çalışma alanları, SSS, süreç.
 * ⚠️ Tüm metinler NÖTR ve bilgilendiricidir. "Uzman / en iyi / başarı" YOKTUR.
 * Çalışma alanları "uzmanlık" değil, "çalışma alanı" olarak sunulur.
 */
import type { LucideIcon } from "lucide-react";
import {
  Gavel,
  Briefcase,
  FileText,
  HeartHandshake,
  ShieldCheck,
  Search,
  ClipboardCheck,
} from "lucide-react";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Ana Sayfa", href: "/" },
  { label: "Hakkımızda", href: "/hakkimizda" },
  { label: "Çalışma Alanları", href: "/calisma-alanlari" },
  { label: "Makaleler", href: "/makaleler" },
  { label: "İletişim", href: "/iletisim" },
];

export type PracticeArea = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  summary: string;
  /** Sayfa içi bilgilendirici bölümler */
  intro: string;
  topics: { heading: string; body: string }[];
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "aile-ve-bosanma-hukuku",
    title: "Aile ve Boşanma Hukuku",
    shortTitle: "Aile ve Boşanma",
    icon: HeartHandshake,
    summary:
      "Boşanma, nafaka, velayet, mal rejimi ve aile içi hukuki süreçlerde danışmanlık ve dava takibi.",
    intro:
      "Aile hukuku, evliliğin kurulmasından sona ermesine kadar geçen süreçte ortaya çıkan hukuki ilişkileri düzenler. Bu alandaki uyuşmazlıklar çoğunlukla hassas ve kişiseldir; sürecin hukuka uygun ve özenle yürütülmesi büyük önem taşır.",
    topics: [
      {
        heading: "Anlaşmalı ve Çekişmeli Boşanma",
        body: "Tarafların boşanma, nafaka, velayet ve mal paylaşımı konularında anlaştığı anlaşmalı boşanma ile bu konularda uyuşmazlık bulunan çekişmeli boşanma süreçlerinde dava hazırlığı ve takibi yapılır.",
      },
      {
        heading: "Nafaka ve Velayet",
        body: "Tedbir, yoksulluk ve iştirak nafakası talepleri ile çocuğun üstün yararı esas alınarak velayet ve kişisel ilişki tesisi konularında hukuki destek sağlanır.",
      },
      {
        heading: "Mal Rejimi ve Tazminat",
        body: "Edinilmiş mallara katılma rejimi kapsamında mal paylaşımı, katkı payı ile maddi ve manevi tazminat talepleri değerlendirilir.",
      },
    ],
  },
  {
    slug: "ceza-hukuku",
    title: "Ceza Hukuku",
    shortTitle: "Ceza",
    icon: Gavel,
    summary:
      "Soruşturma ve kovuşturma aşamalarında şüpheli, sanık ve mağdur vekilliği ile savunma hizmetleri.",
    intro:
      "Ceza hukuku, suç oluşturan fiilleri ve bunlara uygulanacak yaptırımları düzenler. Soruşturmanın ilk anından itibaren hukuki destek almak, kişinin temel hak ve özgürlüklerinin korunması bakımından belirleyicidir.",
    topics: [
      {
        heading: "Soruşturma Aşaması",
        body: "Kollukta ve savcılıkta ifade alma, gözaltı, tutuklama ve adli kontrol işlemlerinde müdafi olarak hukuki yardım sağlanır.",
      },
      {
        heading: "Kovuşturma ve Savunma",
        body: "Asliye ceza ve ağır ceza mahkemelerinde sanık müdafiliği; iddianamenin değerlendirilmesi, delillerin incelenmesi ve savunmanın hazırlanması yürütülür.",
      },
      {
        heading: "Mağdur Hakları",
        body: "Suçtan zarar gören kişilerin haklarının korunması, şikâyet, katılan (müdahil) sıfatıyla davaya katılım ve tazminat süreçlerinde destek verilir.",
      },
    ],
  },
  {
    slug: "is-ve-sosyal-guvenlik-hukuku",
    title: "İş ve Sosyal Güvenlik Hukuku",
    shortTitle: "İş Hukuku",
    icon: Briefcase,
    summary:
      "İşçi ve işveren ilişkileri, işe iade, kıdem-ihbar tazminatı ve işçilik alacaklarına ilişkin süreçler.",
    intro:
      "İş hukuku, işçi ve işveren arasındaki ilişkileri ve karşılıklı hak ve yükümlülükleri düzenler. Hak kayıplarının önlenmesi için süreçlerin zamanında ve usulüne uygun yürütülmesi gereklidir.",
    topics: [
      {
        heading: "İşçilik Alacakları",
        body: "Kıdem ve ihbar tazminatı, fazla mesai, yıllık izin, ulusal bayram ve genel tatil ücretleri gibi alacakların hesaplanması ve talep edilmesi süreçleri yürütülür.",
      },
      {
        heading: "İşe İade",
        body: "İş güvencesi kapsamında geçersiz feshe karşı arabuluculuk ve işe iade davası süreçlerinde hukuki destek sağlanır.",
      },
      {
        heading: "İş Kazası ve Meslek Hastalığı",
        body: "İş kazası ve meslek hastalığından kaynaklanan maddi-manevi tazminat ile sosyal güvenlik hukukuna ilişkin uyuşmazlıklar değerlendirilir.",
      },
    ],
  },
  {
    slug: "icra-ve-iflas-hukuku",
    title: "İcra ve İflas Hukuku",
    shortTitle: "İcra ve İflas",
    icon: FileText,
    summary:
      "Alacak takibi, haciz işlemleri, itirazın iptali ve borçlu-alacaklı ilişkilerinde hukuki süreç yönetimi.",
    intro:
      "İcra ve iflas hukuku, alacakların hukuk düzeni içinde tahsiline ilişkin kuralları düzenler. Hem alacaklının hem de borçlunun haklarının korunması için sürecin doğru yönetilmesi önemlidir.",
    topics: [
      {
        heading: "İlamlı ve İlamsız Takip",
        body: "Mahkeme kararına dayalı ilamlı takip ile senet, çek ve fatura gibi belgelere dayalı ilamsız takip süreçleri başlatılır ve yürütülür.",
      },
      {
        heading: "İtiraz ve Dava Süreçleri",
        body: "Ödeme emrine itiraz, itirazın iptali ve kaldırılması, menfi tespit ve istirdat davaları gibi uyuşmazlıklarda hukuki destek verilir.",
      },
      {
        heading: "Borçlu Hakları",
        body: "Haciz, muhafaza ve satış işlemlerinde borçlunun yasal haklarının korunması ve hukuka aykırı işlemlere karşı başvuru yolları değerlendirilir.",
      },
    ],
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((a) => a.slug === slug);
}

export type ProcessStep = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    icon: Search,
    title: "Başvuru ve İlk Görüşme",
    description:
      "İletişim formu, telefon veya WhatsApp üzerinden başvurunuzu iletirsiniz. Durumunuzu dinler, hukuki çerçeveyi birlikte değerlendiririz.",
  },
  {
    icon: ClipboardCheck,
    title: "Değerlendirme ve Yol Haritası",
    description:
      "Belgeleriniz ve olayın özellikleri incelenir; izlenebilecek hukuki yollar, riskler ve süreç hakkında açık bir bilgilendirme yapılır.",
  },
  {
    icon: ShieldCheck,
    title: "Süreç Yönetimi ve Takip",
    description:
      "Vekâlet ilişkisi kurulduktan sonra dava ve işlemler özenle takip edilir; süreç boyunca düzenli olarak bilgilendirilirsiniz.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "İlk görüşme nasıl yapılır?",
    answer:
      "İletişim formu, telefon veya WhatsApp üzerinden başvurabilirsiniz. Ön görüşmede durumunuzu dinler ve hukuki süreç hakkında genel bir değerlendirme paylaşırız.",
  },
  {
    question: "Vekâlet vermek için nelere ihtiyaç var?",
    answer:
      "Vekâletname, noter aracılığıyla düzenlenir. Dava türüne göre özel yetki gerekebilir; hangi tür vekâletnamenin gerektiği görüşme sırasında tarafınıza bildirilir.",
  },
  {
    question: "Görüşmelerde gizlilik sağlanıyor mu?",
    answer:
      "Evet. Avukatlık mesleğinin temel ilkelerinden biri sır saklama yükümlülüğüdür. Paylaştığınız tüm bilgiler avukat-müvekkil gizliliği kapsamında korunur.",
  },
  {
    question: "Süreç ne kadar sürer?",
    answer:
      "Süre; uyuşmazlığın türüne, mahkemenin iş yoğunluğuna ve dosyanın özelliklerine göre değişir. Değerlendirme sonrası dosyanıza ilişkin öngörülen aşamalar hakkında bilgi verilir.",
  },
  {
    question: "Başka şehirlerden de başvurabilir miyim?",
    answer:
      "Dosyanın niteliğine göre farklı illerdeki işlemler de takip edilebilir. Detaylar için iletişime geçmeniz yeterlidir.",
  },
];
