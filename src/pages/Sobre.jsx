import Card from '../components/Card'

export default function Sobre() {
  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-20">
      <p className="mb-3 font-semibold text-blue-600">
        CONHEÇA MINHA HISTÓRIA
      </p>

      <h1 className="mb-8 text-4xl font-bold text-gray-900 dark:text-white">
        Sobre Mim
      </h1>

      <div className="max-w-3xl">
        <p className="text-lg leading-relaxed text-gray-600 dark:text-gray-300">
          Meu nome é Arthur Cesar. Sou estudante interessado
          em tecnologia, programação e design.

          <br /><br />

          Estou desenvolvendo minhas habilidades na área
          de desenvolvimento de software, buscando aprender
          novas tecnologias e criar projetos que unam
          funcionalidade, criatividade e uma boa experiência
          para o usuário.
        </p>
      </div>

      <h2 className="mb-6 mt-14 text-2xl font-bold text-gray-900 dark:text-white">
        Minhas habilidades
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        <Card
          title="Python"
          description="Lógica de programação e desenvolvimento."
        />

        <Card
          title="Design"
          description="Criatividade, interfaces e experiência do usuário."
        />

        <Card
          title="Tecnologia"
          description="Interesse em inovação e desenvolvimento de software."
        />
      </div>
    </main>
  )
}