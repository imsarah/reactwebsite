// src/components/Content.jsx
import React from 'react';
import Login from './Login.jsx';
import ImageGenerationForm from './Generator.jsx';
import { Auth } from '../firebase-config';
import { useAuthState } from 'react-firebase-hooks/auth';

const Content = () => {
  const [user] = useAuthState(Auth);

  return user ? ImageGenerationForm() : Login();
};

export default Content;