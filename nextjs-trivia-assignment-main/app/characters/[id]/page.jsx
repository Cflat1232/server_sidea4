import Character from "@/components/Character.jsx";

export default async function CharacterDetail({ params }) {
  const { id } = params;

  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
  const data = await response.json();

  return (
    <Character
      name={data.name}
      species={data.species}
      imageURL={data.image}
    />
  );
}

export async function generateStaticParams() {
  const response = await fetch("https://rickandmortyapi.com/api/character");
  const data = await response.json();

  return data.results.map((character) => ({
    id: character.id.toString(),
  }));
}
