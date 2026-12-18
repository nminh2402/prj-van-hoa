export const travelCategories = {
  visit: { label: 'Tham quan', icon: '🏛️', backgroundColor: '#F4E8DE' },
  food: { label: 'Ẩm thực', icon: '🍜', backgroundColor: '#FAEED8' },
  experience: { label: 'Trải nghiệm', icon: '🏮', backgroundColor: '#E8EEE4' },
};

export type TravelCategory = keyof typeof travelCategories;

type TravelRecommendation = {
  name: string;
  category: TravelCategory;
  description: string;
  aliases?: string[];
};

export type TravelDestination = {
  id: string;
  name: string;
  description: string;
  color: string;
  aliases?: string[];
  recommendations: TravelRecommendation[];
};

export const travelDestinations: TravelDestination[] = [
  {
    id: 'hanoi',
    name: 'Hà Nội',
    description: 'Dạo quanh hồ Gươm, ghé di tích và thưởng thức món ngon phố cổ.',
    color: '#254238',
    aliases: ['Hanoi', 'Phố cổ Hà Nội'],
    recommendations: [
      {
        name: 'Văn Miếu – Quốc Tử Giám',
        category: 'visit',
        description: 'Dạo qua các sân trong và tìm hiểu về những tấm bia Tiến sĩ.',
        aliases: ['Văn Miếu', 'Quốc Tử Giám'],
      },
      {
        name: 'Phở Hà Nội',
        category: 'food',
        description: 'Bắt đầu buổi sáng với một bát phở bò nóng ở khu phố cổ.',
      },
      {
        name: 'Dạo quanh hồ Hoàn Kiếm',
        category: 'experience',
        description: 'Đi bộ ven hồ, ngắm Tháp Rùa và ghé cầu Thê Húc.',
        aliases: ['Hồ Hoàn Kiếm', 'Hồ Gươm', 'Tháp Rùa', 'Cầu Thê Húc'],
      },
      {
        name: 'Hoàng thành Thăng Long',
        category: 'visit',
        description: 'Ghé Đoan Môn và khám phá các dấu tích của kinh thành xưa.',
      },
    ],
  },
  {
    id: 'hue',
    name: 'Huế',
    description: 'Thăm quần thể cung đình, thử món Huế và dành một buổi bên sông Hương.',
    color: '#573942',
    aliases: ['Cố đô Huế'],
    recommendations: [
      {
        name: 'Đại Nội Huế',
        category: 'visit',
        description: 'Dạo qua Ngọ Môn và tìm hiểu kiến trúc cung đình triều Nguyễn.',
        aliases: ['Kinh thành Huế', 'Ngọ Môn'],
      },
      {
        name: 'Bún bò Huế',
        category: 'food',
        description: 'Thử vị sả và mắm ruốc đặc trưng trong một bát bún bò.',
      },
      {
        name: 'Nghe ca Huế trên sông Hương',
        category: 'experience',
        description: 'Nghe các làn điệu xứ Huế trong một chuyến du thuyền buổi tối.',
        aliases: ['Sông Hương'],
      },
      {
        name: 'Chùa Thiên Mụ',
        category: 'visit',
        description: 'Ngắm tháp Phước Duyên và dạo quanh khuôn viên chùa ven sông.',
      },
    ],
  },
  {
    id: 'hoian',
    name: 'Hội An',
    description: 'Đi bộ qua những dãy nhà cổ, thưởng thức cao lầu và ngắm đèn lồng lúc lên đèn.',
    color: '#674129',
    aliases: ['Phố cổ Hội An', 'Hoian'],
    recommendations: [
      {
        name: 'Chùa Cầu',
        category: 'visit',
        description: 'Ghé cây cầu mái ngói giữa phố cổ và quan sát các chi tiết kiến trúc.',
      },
      {
        name: 'Cao lầu Hội An',
        category: 'food',
        description: 'Thử sợi cao lầu với thịt xá xíu, rau sống và tóp giòn.',
      },
      {
        name: 'Dạo phố đèn lồng',
        category: 'experience',
        description: 'Đi bộ trong phố cổ khi đèn lồng bắt đầu sáng.',
      },
      {
        name: 'Nhà cổ Tấn Ký',
        category: 'visit',
        description: 'Ghé thăm một ngôi nhà buôn và quan sát cách bố trí gian nhà xưa.',
      },
    ],
  },
];

export type TravelPlace = {
  name: string;
  destination: TravelDestination;
  recommendation?: TravelRecommendation;
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

const indexedPlaces = travelDestinations.flatMap(destination => {
  const area = [destination.name, ...(destination.aliases ?? [])].map(normalize);
  const areaTerms = area.flatMap(name => name.split(' '));

  return [
    { place: { name: destination.name, destination }, names: area, terms: areaTerms },
    ...destination.recommendations.map(recommendation => {
      const names = [recommendation.name, ...(recommendation.aliases ?? [])].map(normalize);
      return {
        place: { name: recommendation.name, destination, recommendation },
        names,
        terms: [...names.flatMap(name => name.split(' ')), ...areaTerms],
      };
    }),
  ];
});

export const findTravelPlaces = (query: string): { exactMatch?: TravelPlace; matches: TravelPlace[] } => {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) {
    return { matches: [] };
  }

  const queryTerms = normalizedQuery.split(' ');
  const matches = indexedPlaces.filter(({ terms }) =>
    queryTerms.every(queryTerm => terms.some(term => term.startsWith(queryTerm))),
  );

  const exactMatch = matches.find(({ names }) => names.includes(normalizedQuery))?.place;
  return { exactMatch, matches: matches.map(({ place }) => place) };
};
