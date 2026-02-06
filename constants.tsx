
import { HistoricalEra, EraDetail } from './types';

export const ERAS: EraDetail[] = [
  {
    id: HistoricalEra.PALEOZOIC,
    title: "Era Paleozoikum",
    years: "541 - 252 Juta Tahun Lalu",
    description: "Zaman kehidupan purba di mana kehidupan meledak di lautan dan perlahan-lahan mulai menaklukkan daratan.",
    bgClass: "from-blue-900 to-indigo-950",
    color: "bg-blue-600",
    featuredAnimals: [
      {
        name: "Anomalocaris",
        description: "Predator puncak pertama di Bumi. Dengan panjang mencapai 1 meter, ia memiliki mata majemuk yang tajam dan lengan pencengkeram untuk memburu mangsa di lautan Kambrium.",
        imageHint: "Anomalocaris swimming in ancient Cambrian ocean"
      },
      {
        name: "Tiktaalik",
        description: "Fosil transisi yang sangat penting. Makhluk ini memiliki karakteristik ikan (sisik dan insang) namun juga memiliki ciri tetrapoda (leher dan struktur tulang sirip menyerupai kaki) untuk merangkak di air dangkal.",
        imageHint: "Tiktaalik crawling on ancient shoreline"
      }
    ]
  },
  {
    id: HistoricalEra.MESOZOIC,
    title: "Era Mesozoikum",
    years: "252 - 66 Juta Tahun Lalu",
    description: "Zaman kejayaan dinosaurus. Benua-benua mulai terpisah dan iklim yang hangat mendukung pertumbuhan flora dan fauna raksasa.",
    bgClass: "from-green-900 to-emerald-950",
    color: "bg-green-600",
    featuredAnimals: [
      {
        name: "Tyrannosaurus Rex",
        description: "Raja kadal pemangsa dengan gigitan terkuat yang pernah ada. Ia memiliki penglihatan binokular yang lebih baik dari elang dan penciuman yang sangat tajam untuk melacak mangsa.",
        imageHint: "T-Rex roaring in Cretaceous forest"
      },
      {
        name: "Argentinosaurus",
        description: "Salah satu hewan darat terbesar yang pernah hidup. Panjangnya mencapai 35 meter dengan berat sekitar 70-100 ton, menjadikannya raksasa herbivora yang tak tertandingi.",
        imageHint: "Argentinosaurus herd walking through plains"
      }
    ]
  },
  {
    id: HistoricalEra.CENOZOIC,
    title: "Era Kenozoikum",
    years: "66 Juta Tahun Lalu - Sekarang",
    description: "Era mamalia dan burung. Setelah kepunahan dinosaurus, mamalia berkembang pesat mengisi relung ekologis yang kosong hingga munculnya manusia.",
    bgClass: "from-amber-900 to-stone-950",
    color: "bg-amber-600",
    featuredAnimals: [
      {
        name: "Mammoth Berbulu",
        description: "Gajah purba yang beradaptasi sempurna dengan zaman es. Memiliki gading melengkung hingga 4 meter dan lapisan lemak serta bulu tebal untuk bertahan di suhu ekstrem.",
        imageHint: "Woolly Mammoth in snowy tundra"
      },
      {
        name: "Smilodon (Kucing Sabertooth)",
        description: "Predator ikonik dengan taring panjang yang bisa mencapai 28 cm. Ia memiliki tubuh yang jauh lebih kekar dibanding singa modern, dirancang untuk melumpuhkan mangsa besar seperti bison.",
        imageHint: "Smilodon ready to pounce in grassy fields"
      }
    ]
  },
  {
    id: HistoricalEra.MODERN,
    title: "Era Modern (Antroposen)",
    years: "Zaman Kontemporer",
    description: "Dunia seperti yang kita kenal sekarang, di mana biodiversitas menghadapi tantangan besar akibat aktivitas manusia dan perubahan iklim global.",
    bgClass: "from-emerald-900 to-teal-950",
    color: "bg-emerald-600",
    featuredAnimals: [
      {
        name: "Paus Biru",
        description: "Hewan terbesar yang pernah diketahui hidup di Bumi, bahkan lebih besar dari dinosaurus mana pun. Jantungnya seukuran mobil kecil dan lidahnya seberat satu ekor gajah.",
        imageHint: "Blue whale breaching in deep blue ocean"
      },
      {
        name: "Orangutan",
        description: "Primata cerdas dengan DNA 97% mirip manusia. Mereka adalah insinyur hutan yang menyebarkan biji-bijian, namun kini terancam punah akibat hilangnya habitat hutan hujan.",
        imageHint: "Orangutan swinging in Borneo rainforest"
      }
    ]
  }
];
