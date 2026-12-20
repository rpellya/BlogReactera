import { useTranslation } from 'react-i18next';
import { Page } from 'widgets/Page';
import { Card } from 'shared/ui/Card/Card';
import { Text, TextSize } from 'shared/ui/Text/Text';
import { HStack, VStack } from 'shared/ui/Stack';
import cls from './AboutPage.module.scss';

const PORTFOLIO_URL = 'https://pellya.site';
const GITHUB_URL = 'https://github.com/rpellya';
const PORTFOLIO_LABEL = 'pellya.site';
const GITHUB_LABEL = 'GitHub';
const COPYRIGHT_LABEL = '© Copyright Pellya';
const EXTERNAL_ARROW = '↗';

const TECH_STACK = [
    'React',
    'TypeScript',
    'Redux Toolkit',
    'FSD',
    'Webpack',
    'i18next',
    'Storybook',
    'Jest',
];

const AboutPage = () => {
    const { t } = useTranslation('about');

    return (
        <Page>
            <VStack gap="16" className={cls.content}>
                <Text
                    title={t('About us')}
                    text={t('Subtitle')}
                    size={TextSize.L}
                />

                <Card className={cls.card}>
                    <VStack gap="12">
                        <Text
                            title={t('Project title')}
                            text={t('Project description')}
                            size={TextSize.M}
                        />
                        <div className={cls.stack}>
                            {TECH_STACK.map((tech) => (
                                <span key={tech} className={cls.badge}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </VStack>
                </Card>

                <Card className={cls.card}>
                    <VStack gap="16">
                        <Text
                            title={t('Author title')}
                            text={t('Author description')}
                            size={TextSize.M}
                        />
                        <HStack gap="12" className={cls.actions}>
                            <a
                                href={PORTFOLIO_URL}
                                target="_blank"
                                rel="noreferrer"
                                className={cls.primaryLink}
                            >
                                <span>{t('Open portfolio')}</span>
                                <span className={cls.domain}>
                                    {PORTFOLIO_LABEL}
                                </span>
                                <span aria-hidden>{EXTERNAL_ARROW}</span>
                            </a>
                            <a
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noreferrer"
                                className={cls.secondaryLink}
                            >
                                <span>{GITHUB_LABEL}</span>
                                <span aria-hidden>{EXTERNAL_ARROW}</span>
                            </a>
                        </HStack>
                    </VStack>
                </Card>

                <p className={cls.copyright}>{COPYRIGHT_LABEL}</p>
            </VStack>
        </Page>
    );
};

export default AboutPage;
