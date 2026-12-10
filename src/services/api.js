const API_URL =
  'https://api.github.com/users/CarrieBungas/repos?sort=updated&per_page=20'

export async function getProjects() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Não foi possível carregar os projetos.')
  }

  const data = await response.json()

  return data.filter((project) => !project.fork)
}