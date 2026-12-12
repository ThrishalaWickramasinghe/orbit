import { Button } from '../../../components/Button';
import { StateView } from '../../../components/StateView';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { selectCurrentUser, signedOut } from '../../auth/authSlice';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);

  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Unknown user';

  return (
    <StateView icon="user" title={fullName} message={user?.email}>
      <Button
        title="Log out"
        variant="secondary"
        icon="log-out"
        onPress={() => dispatch(signedOut())}
      />
    </StateView>
  );
}
