// Deliberately broken demo. The key below is fake.
const openAiKey = 'sk-proj-DEMOonlyNotReal0DEMOonlyNotReal0DEMOonlyNotReal0';
const api = 'http://api.example-shop.com/v1';

Future<void> register(auth) async {
  await auth.signUp();
  print('signed up');
}
