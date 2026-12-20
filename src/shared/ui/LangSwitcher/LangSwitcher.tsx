import { classNames } from 'shared/lib/classNames/classNames';
import { useTranslation } from 'react-i18next';
import React, { memo, useCallback } from 'react';
import FlagRu from 'shared/assets/icons/flagRu.svg';
import FlagEn from 'shared/assets/icons/flagEn.svg';
import cls from './LangSwitcher.module.scss';
import { Button, ButtonVariant } from '../Button/Button';

type Language = 'ru' | 'en';

const LANG_LABELS: Record<Language, string> = {
    ru: 'RU',
    en: 'EN',
};

interface LangSwitcherProps {
    className?: string;
    short?: boolean;
}

export const LangSwitcher = memo(({ className, short }: LangSwitcherProps) => {
    const { t, i18n } = useTranslation();

    const currentLanguage: Language = i18n.language?.startsWith('ru')
        ? 'ru'
        : 'en';

    const setLanguage = useCallback(
        (lang: Language) => {
            if (i18n.language !== lang) {
                i18n.changeLanguage(lang);
            }
            if (typeof document !== 'undefined') {
                document.documentElement.lang = lang;
            }
        },
        [i18n],
    );

    const toggleLanguage = useCallback(() => {
        setLanguage(currentLanguage === 'ru' ? 'en' : 'ru');
    }, [currentLanguage, setLanguage]);

    const handleSegmentClick = (
        e: React.MouseEvent<HTMLSpanElement>,
        targetLang: Language,
    ) => {
        e.stopPropagation();
        setLanguage(targetLang);
    };

    if (short) {
        return (
            <Button
                theme={ButtonVariant.CLEAR}
                className={classNames(cls.switcher, {}, [
                    cls.compact,
                    className,
                ])}
                onClick={toggleLanguage}
                aria-label={t('Language switcher. Current: {{lang}}', {
                    lang: currentLanguage.toUpperCase(),
                })}
                title={t('Switch language')}
            >
                <span className={classNames(cls.segment, {}, [cls.active])}>
                    <span className={cls.flagWrapper}>
                        {currentLanguage === 'ru' ? (
                            <FlagRu className={cls.flag} aria-hidden />
                        ) : (
                            <FlagEn className={cls.flag} aria-hidden />
                        )}
                    </span>
                    <span className={cls.langText}>
                        {LANG_LABELS[currentLanguage]}
                    </span>
                </span>
            </Button>
        );
    }

    return (
        <Button
            theme={ButtonVariant.CLEAR}
            className={classNames(
                cls.switcher,
                { [cls.isEn]: currentLanguage === 'en' },
                [className],
            )}
            onClick={toggleLanguage}
            aria-label={t('Language switcher. Current: {{lang}}', {
                lang: currentLanguage.toUpperCase(),
            })}
            title={t('Switch language')}
        >
            <span className={cls.thumb} aria-hidden />

            <span
                className={classNames(cls.segment, {
                    [cls.active]: currentLanguage === 'ru',
                })}
                onClick={(e) => handleSegmentClick(e, 'ru')}
                role="presentation"
            >
                <span className={cls.flagWrapper}>
                    <FlagRu className={cls.flag} aria-hidden />
                </span>
                <span className={cls.langText}>{LANG_LABELS.ru}</span>
            </span>

            <span
                className={classNames(cls.segment, {
                    [cls.active]: currentLanguage === 'en',
                })}
                onClick={(e) => handleSegmentClick(e, 'en')}
                role="presentation"
            >
                <span className={cls.flagWrapper}>
                    <FlagEn className={cls.flag} aria-hidden />
                </span>
                <span className={cls.langText}>{LANG_LABELS.en}</span>
            </span>
        </Button>
    );
});
