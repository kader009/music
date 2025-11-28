import Image from 'next/image';

const categories = [
  {
    name: 'Pop Ballad',
    image: '/assets/category_pop_ballad_1764328899528.png',
  },
  { name: 'Hip-Hop', image: '/assets/category_hip_hop_1764328929233.png' },
  { name: 'Ballad', image: '/assets/category_pop_ballad_1764328899528.png' },
  {
    name: "Rock 'n' Roll",
    image: '/assets/category_rock_n_roll_1764329004898.png',
  },
  { name: 'Rap', image: '/assets/category_hip_hop_1764328929233.png' },
];

const CategorySection = () => {
  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white inline-block">
          Category Search
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((category, index) => (
          <div
            key={index}
            className="relative h-48 rounded-xl overflow-hidden group cursor-pointer"
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>

            <div className="absolute inset-0 flex items-center justify-center">
              <span className="bg-black/40 backdrop-blur-md border border-white text-white px-6 py-2 rounded-full text-sm font-medium group-hover:bg-purple-600/80 transition-colors">
                {category.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;
