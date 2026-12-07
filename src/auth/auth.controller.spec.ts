import type { Response as ExpressResponse } from 'express';
import type { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

jest.mock('./auth.service', () => ({
  AuthService: class AuthService {},
}));

describe('AuthController', () => {
  it('forwards the session cookie without returning the session token', async () => {
    const authService = {
      loginUser: jest.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            token: 'opaque-session-token',
            user: { id: 'user-id', email: 'person@example.com' },
          }),
          {
            status: 200,
            headers: {
              'content-type': 'application/json',
              'set-cookie':
                'better-auth.session_token=opaque-session-token; HttpOnly; SameSite=Lax',
            },
          },
        ),
      ),
    } as unknown as AuthService;
    const controller = new AuthController(authService);
    const response = {
      setHeader: jest.fn(),
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    } as unknown as ExpressResponse;

    await controller.login(
      { email: 'person@example.com', password: 'a-secure-password' },
      response,
    );

    expect(response.setHeader).toHaveBeenCalledWith(
      'Set-Cookie',
      expect.arrayContaining([
        expect.stringContaining('HttpOnly'),
      ]),
    );
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.json).toHaveBeenCalledWith({
      user: { id: 'user-id', email: 'person@example.com' },
    });
  });
});
