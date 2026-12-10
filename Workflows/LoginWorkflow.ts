import { test, type Page } from '@playwright/test';
import { LoginActions } from '../PageObjects/Login/LoginActions';
import { type EnvironmentData } from '../Scripts/environment';
import { HomeWorkflow } from './HomeWorkflow';

export class LoginWorkflow {
  constructor(private readonly page: Page, private readonly data: EnvironmentData) { }

  async executar(validar: (page: Page) => Promise<void>) {
    await test.step('Login e home', async () => {
      const login = new LoginActions(this.page);
      await login.abrirLogin(this.data);
      await login.preencherUsuario(this.data.login.usuario);
      await login.preencherSenha(this.data.login.senha);
      await login.clicarOk();
      await validar(this.page);
      HomeWorkflow.registrarHomeAutenticada(this.page);
    });
    return { page: this.page };
  }
}
