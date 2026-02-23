export default function DogCard(props: any) {
  const { name, description, life, male_weight, female_weight, hypoallergenic } = props?.attributes || {};

  return (
    <div className="w-[800px] mx-auto text-center shadow-md rounded-md p-4 my-10 bg-slate-100">
      <h1 className="text-lg font-bold mb-5">{name}</h1>
      <p className="mb-5">{description}</p>
      <p>
        <span className="font-semibold">Life Expectancy:</span> {life.min} to {life.max} years
      </p>
      <p>
        <span className="font-semibold">Weight(Male):</span> {male_weight.min} to {male_weight.max} kg
      </p>
      <p>
        <span className="font-semibold">Weight(Female):</span> {female_weight.min} to {female_weight.max} kg
      </p>
      <p>
        <span className="font-semibold">Hypoallergenic:</span> {hypoallergenic ? "Yes" : "No"}
      </p>
    </div>
  );
}
