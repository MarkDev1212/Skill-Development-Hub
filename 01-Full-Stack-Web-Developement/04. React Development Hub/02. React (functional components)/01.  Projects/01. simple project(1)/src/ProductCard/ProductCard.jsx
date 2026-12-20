export default function VerticalCardGrid() {
  const cards = [
    { title: "King Sofa", subtitle: "bestseller", description: "this is a great sofa." },
    { title: "L-shape Sofa", subtitle: "good   ", description: "this is a good sofa." },
    { title: "Daining Table", subtitle: "bestseller", description: "this is a great dining table." },
    { title: "Office Chair", subtitle: "bestseller", description: "this is a great office chair." },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {cards.map((card, index) => (
        <div
          key={index}
          className="flex flex-col justify-between rounded-lg border p-4 shadow bg-white"
        >
          {/* Top text section */}
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase text-blue-600">
              {card.subtitle}
            </span>
            <h3 className="text-lg font-bold text-gray-900">{card.title}</h3>
            <p className="text-sm text-gray-600">{card.description}</p>
          </div>
         
        </div>
      ))}
    </div>
  );
}
