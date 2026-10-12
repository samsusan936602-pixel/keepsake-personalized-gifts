import test from 'node:test';
import assert from 'node:assert/strict';
import { POST as login } from '../app/api/auth/login/route';
import { POST as register } from '../app/api/auth/register/route';
for (const [name, handler] of [['login', login], ['register', register]] as const) {
  test(`${name} never creates a demo session`, async () => {
    const response = await handler(new Request('https://trevonmerchants.com/api/auth/' + name, {method:'POST', body:JSON.stringify({name:'Test',email:'test@example.com',password:'password'})}));
    assert.equal(response.status, 503);
    assert.equal('token' in await response.json(), false);
  });
}
