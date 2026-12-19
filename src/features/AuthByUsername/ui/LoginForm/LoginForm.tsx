import { classNames } from 'shared/lib/classNames/classNames';
import { useTranslation } from 'react-i18next';
import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { Input } from 'shared/ui/Input/Input';
import { useSelector } from 'react-redux';
import { FormEvent, memo, useCallback } from 'react';
import { Text, TextTheme } from 'shared/ui/Text/Text';
import {
    DynamicModuleLoader,
    ReducersList,
} from 'shared/lib/components/DynamicModuleLoader/DynamicModuleLoader';
import { useAppDispatch } from 'shared/lib/hooks/useAppDispatch/useAppDispatch';
import { loginByUsername } from '../../model/services/loginByUsername/loginByUsername';
import { getLoginUsername } from '../../model/selectors/getLoginUsername/getLoginUsername';
import { getLoginPassword } from '../../model/selectors/getLoginPassword/getLoginPassword';
import { getLoginError } from '../../model/selectors/getLoginError/getLoginError';
import { getLoginIsLoading } from '../../model/selectors/getLoginIsLoading/getLoginIsLoading';
import { loginActions, loginReducer } from '../../model/slice/loginSlice';
import cls from './LoginForm.module.scss';

export interface LoginFormProps {
    onSuccess: () => void;
    className?: string;
}

// Could be transferred to Prop, but so a link to
// a new object will not be created for each render
const initialReducers: ReducersList = {
    loginForm: loginReducer,
};

const LoginForm = memo(({ className, onSuccess }: LoginFormProps) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const username = useSelector(getLoginUsername);
    const password = useSelector(getLoginPassword);
    const error = useSelector(getLoginError);
    const isLoading = useSelector(getLoginIsLoading);

    const onChangeUsername = useCallback(
        (value: string) => {
            dispatch(loginActions.setUserName(value));
        },
        [dispatch],
    );

    const onChangePassword = useCallback(
        (value: string) => {
            dispatch(loginActions.setPassword(value));
        },
        [dispatch],
    );

    const onLoginClick = useCallback(
        async (e?: FormEvent) => {
            e?.preventDefault();
            if (isLoading) return;
            const result = await dispatch(loginByUsername({ username, password }));
            if (result.meta.requestStatus === 'fulfilled') {
                onSuccess();
            }
        },
        [dispatch, password, username, onSuccess, isLoading],
    );

    return (
        <DynamicModuleLoader reducers={initialReducers}>
            <form
                onSubmit={onLoginClick}
                className={classNames(cls.LoginForm, {}, [className])}
            >
                <Text title={t('Auth form')} />
                {error && (
                    <Text
                        text={t('You introduced a wrong login or password')}
                        theme={TextTheme.ERROR}
                    />
                )}
                <Input
                    autofocus
                    type="text"
                    value={username}
                    className={cls.input}
                    onChange={onChangeUsername}
                    placeholder={t('Enter username')}
                />
                <Input
                    type="password"
                    value={password}
                    className={cls.input}
                    onChange={onChangePassword}
                    placeholder={t('Enter password')}
                />
                <Button
                    type="submit"
                    disabled={isLoading}
                    className={cls.loginBtn}
                    theme={ButtonVariant.OUTLINE}
                >
                    {t('Login')}
                </Button>
            </form>
        </DynamicModuleLoader>
    );
});

export default LoginForm;
