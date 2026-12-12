import { Button } from '../../../components/Button';
import { StateView } from '../../../components/StateView';
import type { AuthScreenProps } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { signedIn } from '../authSlice';

// Placeholder: the real login form (react-hook-form + Zod + DummyJSON)
// replaces this in the authentication step.
export function LoginScreen({ navigation }: AuthScreenProps<'Login'>) {
  const dispatch = useAppDispatch();

  const continueAsGuest = () => {
    // TODO(auth step): remove. Temporary sign-in so the tabs can be tested.
    dispatch(
      signedIn({
        token: 'temporary-token',
        user: {
          id: 0,
          username: 'guest',
          firstName: 'Guest',
          lastName: 'User',
          email: 'guest@example.com',
          image: '',
        },
      }),
    );
  };

  return (
    <StateView
      icon="log-in"
      title="Welcome to Orbit"
      message="The login form comes in the next step."
    >
      <Button title="Continue (temporary)" icon="arrow-right" onPress={continueAsGuest} />
      <Button
        title="Create an account"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
      />
    </StateView>
  );
}
