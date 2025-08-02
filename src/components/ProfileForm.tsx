'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  TextField,
  Paper,
  Alert,
  Grid,
} from '@mui/material';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import BrandButton from './BrandButton';

import {
  userProfileSchema,
  UserProfileFormValues,
} from '@/libs/schemas/userProfileSchema';
import { selectUser, updateUserProfile } from '@/redux/userSlice';

const formatPhoneNumber = (value: string) => {
  if (!value) return value;
  const digits = value.replace(/\D/g, '').slice(0, 10);
  const areaCode = digits.slice(0, 3);
  const middle = digits.slice(3, 6);
  const last = digits.slice(6, 10);

  if (digits.length > 6) {
    return `(${areaCode}) ${middle}-${last}`;
  } else if (digits.length > 3) {
    return `(${areaCode}) ${middle}`;
  } else if (digits.length > 0) {
    return `(${areaCode}`;
  }
  return '';
};


export default function ProfileForm() {
  const [isSuccess, setIsSuccess] = useState(false);
  const dispatch = useDispatch();
  const currentUser = useSelector(selectUser);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<UserProfileFormValues>({
    resolver: zodResolver(userProfileSchema),
    defaultValues: {
      firstName: currentUser.firstName,
      lastName: currentUser.lastName,
      email: currentUser.email,
      phone: currentUser.phone || '',
    },
  });

  const onSubmit = async (data: UserProfileFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    dispatch(updateUserProfile(data));
    setIsSuccess(true);
  };

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess]);

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      variant="outlined"
      sx={{ p: 4, maxWidth: 'md', borderRadius: 3, bgcolor: 'white' }}
    >
      {isSuccess && (
        <Alert
          severity="success"
          sx={{ mb: 3 }}
          onClose={() => setIsSuccess(false)}
        >
          Profile updated successfully!
        </Alert>
      )}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="First Name"
            {...register('firstName')}
            error={!!errors.firstName}
            helperText={errors.firstName?.message}
            disabled={isSubmitting}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Last Name"
            {...register('lastName')}
            error={!!errors.lastName}
            helperText={errors.lastName?.message}
            disabled={isSubmitting}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            type="email"
            label="Email Address"
            {...register('email')}
            error={!!errors.email}
            helperText={errors.email?.message}
            disabled={isSubmitting}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number (Optional)"
                placeholder="(123) 456-7890"
                variant="outlined"
                onChange={(e) => {
                  const formatted = formatPhoneNumber(e.target.value);
                  field.onChange(formatted);
                }}
                error={!!errors.phone}
                helperText={errors.phone?.message}
                disabled={isSubmitting}
              />
            )}
          />
        </Grid>
      </Grid>
      <BrandButton
        type="submit"
        disabled={isSubmitting}
        sx={{ mt: 3 }}
      >
        {isSubmitting ? 'Saving...' : 'Save Changes'}
      </BrandButton>
    </Paper>
  );
}