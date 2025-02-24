import Review from './Review';

interface ReviewData {
  rating: number;
  title: string;
  content: string;
  author: string;
  designation: string;
}

interface ReviewsProps {
  reviews?: ReviewData[];
}

const defaultReviews: ReviewData[] = [
  {
    rating: 4,
    title: 'Simples e poderoso!',
    content:
      'Eu já testei vários aplicativos de organização, mas este é de longe o melhor. Fácil de usar, mas com recursos poderosos que fazem toda a diferença no meu dia a dia.',
    author: 'Carlos Lima',
    designation: 'Engenheiro de Software',
  },

  {
    rating: 5,
    title: 'A produtividade nunca foi tão fácil!',
    content:
      'Desde que comecei a usar este app, minha produtividade aumentou significativamente. A interface é intuitiva, e os lembretes me ajudam a manter o foco no que realmente importa.',
    author: 'Alice Mendes',
    designation: 'Empreendedora',
  },
];

const Reviews: React.FC<ReviewsProps> = ({ reviews = defaultReviews }) => {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl text-center mb-8 text-gray-900 dark:text-white">
          A beautiful reviews section
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
          {reviews.map((review, index) => (
            <Review key={index} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
