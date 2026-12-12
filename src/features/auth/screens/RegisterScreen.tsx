import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { Banner } from '../../../components/Banner';
import { Button } from '../../../components/Button';
import { FormTextField } from '../../../components/FormTextField';
import type { AuthScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../utils/getErrorMessage';
import { useRegisterMutation } from '../authApi';
import { AuthLayout } from '../components/AuthLayout';
import { registerSchema, type RegisterFormValues } from '../schemas';

export function RegisterScreen({ navigation }: AuthScreenProps<'Register'>) {
  const [register, { isLoading }] = useRegisterMutation();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = handleSubmit(async ({ confirmPassword: _unused, ...newUser }) => {
    try {
      const created = await register(newUser).unwrap();
      // Go back to Login and show a success message there.
      navigation.popTo('Login', { registeredUsername: created.username });
    } catch (error) {
      setError('root', { message: getErrorMessage(error) });
    }
  });

  return (
    <AuthLayout title="Join Orbit" subtitle="Create an account to save your favourite stories">
      {errors.root?.message ? <Banner type="error" message={errors.root.message} /> : null}

      <FormTextField
        control={control}
        name="firstName"
        label="First name"
        icon="user"
        autoComplete="given-name"
        textContentType="givenName"
      />
      <FormTextField
        control={control}
        name="lastName"
        label="Last name"
        icon="user"
        autoComplete="family-name"
        textContentType="familyName"
      />
      <FormTextField
        control={control}
        name="username"
        label="Username"
        icon="at-sign"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="username-new"
        textContentType="username"
      />
      <FormTextField
        control={control}
        name="email"
        label="Email"
        icon="mail"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
      />
      <FormTextField
        control={control}
        name="password"
        label="Password"
        icon="lock"
        placeholder="At least 8 characters, with a number"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
      />
      <FormTextField
        control={control}
        name="confirmPassword"
        label="Confirm password"
        icon="lock"
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={() => onSubmit()}
      />

      <Button title="Create account" icon="user-plus" onPress={onSubmit} loading={isLoading} />
      <Button
        title="I already have an account"
        variant="secondary"
        onPress={() => navigation.popTo('Login')}
        disabled={isLoading}
      />
    </AuthLayout>
  );
}
