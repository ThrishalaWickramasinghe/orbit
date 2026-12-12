import { Button } from '../../../components/Button';
import { StateView } from '../../../components/StateView';
import type { AuthScreenProps } from '../../../navigation/types';

// Placeholder: the real registration form replaces this in the authentication step.
export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  return (
    <StateView
      icon="user-plus"
      title="Create an account"
      message="The registration form comes in the next step."
    >
      <Button
        title="Back to login"
        variant="secondary"
        icon="arrow-left"
        onPress={() => navigation.navigate('Login')}
      />
    </StateView>
  );
}
