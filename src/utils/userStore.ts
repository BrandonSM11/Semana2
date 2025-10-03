export class UserStore {
  list() {
    console.log(" GET  Listar usuarios");
  }

  findByName(name: string) {
    console.log(` GET  Buscar usuario por nombre`);
  }

  create(user: { name: string; age: number }) {
    console.log(" POST users Crear usuario");
  }

  update(id: number, user: { name?: string; age?: number }) {
    console.log(` PATCH Actualizar usuario`);
  }

  remove(id: number) {
    console.log(` DELETE Eliminar usuario`);
  }
}
