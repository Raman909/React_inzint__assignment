import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addUser } from '../features/users/usersSlice';
import UserForm from '../components/UserForm';

const AddUser = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isLoading, error } = useSelector(
    (state) => state.users
  );

  const handleSubmit = async (data) => {
    const userData = { ...data };

    try {
      await dispatch(addUser(userData)).unwrap();
      navigate('/');
    } catch (err) {
      console.error("Failed to save the user: ", err);
    }
  };

  return (
    <>
      {error && (
        <div className="text-red-600 mb-4">
          {error}
        </div>
      )}

      <UserForm
        title="Add New User"
        onSubmit={handleSubmit}
        isLoading={isLoading}
      />
    </>
  );
};

export default AddUser;
