// Um clarão curto esconde a troca de cenário: a mesma vista, em outro tempo
import { espera, J } from './motor.js';

const d = document.createElement('div'); d.id = 'clarao'; d.hidden = true; document.body.append(d);
export async function clarao(meio) { d.hidden = false; d.classList.toggle('suave', !!J.suave); void d.offsetWidth; d.classList.add('on'); await espera(J.suave ? 520 : 380); await meio(); await espera(90); d.classList.remove('on'); await espera(J.suave ? 520 : 620); d.hidden = true; }
