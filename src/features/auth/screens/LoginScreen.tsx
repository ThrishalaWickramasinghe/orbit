import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { FormTextField } from '../../../components/FormTextField';
import type { AuthScreenProps } from '../../../navigation/types';
import { useAppDispatch } from '../../../store/hooks';
import { getErrorMessage } from '../../../utils/getErrorMessage';
import { logIn } from '../authSlice';
import { AuthLayout } from '../components/AuthLayout';
import { loginSchema, type LoginFormValues } from '../schemas';

export function LoginScreen({ navigation, route }: AuthScreenProps<'Login'>) {
  const dispatch = useAppDispatch();
  const registeredUsername = route.params?.registeredUsername;

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      // On success the auth state changes and RootNavigator shows the tabs.
      await dispatch(logIn(values)).unwrap();
    } catch (error) {
      setError('root', { message: getErrorMessage(error) });
    }
  });

  return (
    <AuthLayout
      title="Welcome to Orbit"
      subtitle="Sign in to explore the latest space news"
      edges={['top', 'bottom']}
    >
      {registeredUsername ? (
        <Banner
          type="success"
          message={`Account created for @${registeredUsername}. DummyJSON is a demo API and doesn't save new accounts, so sign in with one of its test users.`}
        />
      ) : null}
      {errors.root?.message ? <Banner type="error" message={errors.root.message} /> : null}

      <FormTextField
        control={control}
        name="username"
        label="Username"
        icon="user"
        placeholder="e.g. emilys"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username"
        textContentType="username"
        returnKeyType="next"
      />
      <FormTextField
        control={control}
        name="password"
        label="Password"
        icon="lock"
        placeholder="Your password"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={() => onSubmit()}
      />

      <Button title="Log in" icon="log-in" onPress={onSubmit} loading={isSubmitting} />
      <Button
        title="Create an account"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
        disabled={isSubmitting}
      />
    </AuthLayout>
  );
}
