import { type Page } from '@playwright/test';
import { LoginObjects } from './LoginObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { fill, click } from '../../Scripts/actions';

export class LoginActions {
  constructor(private readonly page: Page) { }

  async abrirLogin(data: EnvironmentData) {
    const url = new URL(
      requireConfigured(data.login.path, 'login.path'),
      requireConfigured(data.baseURL, 'baseURL'),
    );
    await this.page.goto(url.href);
  }

  async preencherUsuario(usuario: string) {
    await fill(this.page, LoginObjects.usuario, requireConfigured(usuario, 'login.usuario'));
  }

  async preencherSenha(senha: string) {
    await fill(this.page, LoginObjects.senha, requireConfigured(senha, 'login.senha'));
  }

  async clicarOk() {
    await click(this.page, LoginObjects.entrar);
  }
}
