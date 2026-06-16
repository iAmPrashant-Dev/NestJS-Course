import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Authentication System (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('handles a signup request and get current user', async () => {
    const _email = 'test@example.com'
    const res = await request(app.getHttpServer())
      .post('/auth/signup')
      .send({email:_email, password:'password'})
      .expect(201);

      const cookie = res.get('Set-Cookie');
      const {body} = await request(app.getHttpServer())
        .get('/auth/who')
        .set('Cookie', cookie)
        .expect(200)

    expect(body.email).toEqual(_email);
  });

  it('handles a signin request', async () => {
    const _email = 'test@example.com'
    return request(app.getHttpServer())
      .post('/auth/signin')
      .send({email:_email, password:'password'})
      .expect(200)
      .then((res)=>{
        const {id, email} = res.body;
        expect(id).toBeDefined();
        expect(email).toEqual(_email);
      })
  });


  
});
