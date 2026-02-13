import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
  fetchUserById,
  editUser,
  clearSelectedUser
} from '../features/users/usersSlice';
import UserForm from '../components/UserForm';

const EditUser = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { selectedUser: user, loading, error } = useSelector(
    (state) => state.users
  );

  useEffect(() => {
    dispatch(fetchUserById(id));

    return () => {
      dispatch(clearSelectedUser());
    };
  }, [dispatch, id]);

  const handleSubmit = async (data) => {
    try {
      await dispatch(editUser({ id, data })).unwrap();
      navigate('/');
    } catch (err) {
      console.error("Failed to update the user: ", err);
    }
  };

  if (loading && !user)
    return <div className="text-center mt-10">Loading...</div>;

  if (error && !user)
    return (
      <div className="text-center mt-10 text-red-600">
        Error: {error}
      </div>
    );

  if (!user) return null;

  return (
    <>
      {error && (
        <div className="text-red-600 mb-4">{error}</div>
      )}

      <UserForm
        title="Edit User"
        defaultValues={user}
        onSubmit={handleSubmit}
        isLoading={loading}
      />
    </>
  );
};

export default EditUser;
