import {users} from "./utils"    
import {User} from "./dto"
export function authenticate(username: string, password: string): boolean {
  const userFound = users.find((u:User) => u.name === username);
  return userFound !== undefined && userFound.password === password;
}