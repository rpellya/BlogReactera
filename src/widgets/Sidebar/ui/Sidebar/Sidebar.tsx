import { classNames } from 'shared/lib/classNames/classNames';
import { memo, useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { LangSwitcher } from 'shared/ui/LangSwitcher/LangSwitcher';
import { Button, ButtonVariant } from 'shared/ui/Button/Button';
import { useSelector } from 'react-redux';
import { VStack } from 'shared/ui/Stack';
import CollapseIcon from 'shared/assets/icons/sidebar-collapse.svg';
import { getSiderbarItems } from '../../model/selecotrs/getSidebarItems';
import cls from './Sidebar.module.scss';
import { SidebarItem } from '../SidebarItem/SidebarItem';

const AUTHOR_NAME = 'Pellya';
const GITHUB_URL = 'https://github.com/rpellya';
const SIDEBAR_COLLAPSED_KEY = 'siderCollapsed';
const SIDEBAR_NAV_ID = 'sidebar-nav';

const getInitialCollapsed = () => {
    try {
        return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === 'true';
    } catch {
        return false;
    }
};

interface SidebarProps {
    className?: string;
}

export const Sidebar = memo(({ className }: SidebarProps) => {
    const { t } = useTranslation();
    const [collapsed, setCollapsed] = useState<boolean>(getInitialCollapsed);
    const sidebarItemsList = useSelector(getSiderbarItems);

    const onToggle = useCallback(() => {
        setCollapsed((prev) => {
            const next = !prev;
            try {
                localStorage.setItem(
                    SIDEBAR_COLLAPSED_KEY,
                    JSON.stringify(next),
                );
            } catch {
                // ignore storage errors
            }
            return next;
        });
    }, []);

    const toggleLabel = t(collapsed ? 'Expand sidebar' : 'Collapse sidebar');

    const itemList = useMemo(
        () =>
            sidebarItemsList.map((item) => (
                <SidebarItem
                    key={item.path}
                    item={item}
                    collapsed={collapsed}
                />
            )),
        [collapsed, sidebarItemsList],
    );

    return (
        <section
            data-testid="sidebar"
            className={classNames(cls.Sidebar, { [cls.collapsed]: collapsed }, [
                className,
            ])}
        >
            <nav id={SIDEBAR_NAV_ID} className={cls.nav}>
                <VStack align={collapsed ? 'center' : 'start'} gap="16">
                    {itemList}
                </VStack>
            </nav>
            <footer className={cls.footer}>
                <VStack
                    align="center"
                    gap="12"
                    max
                    className={cls.footerContent}
                >
                    <LangSwitcher short={collapsed} />
                    {!collapsed && (
                        <div className={cls.designed}>
                            <span>{t('Created by')}</span>
                            <a
                                className={cls.link}
                                href={GITHUB_URL}
                                target="_blank"
                                rel="noreferrer"
                            >
                                {AUTHOR_NAME}
                            </a>
                        </div>
                    )}
                </VStack>
                <Button
                    theme={ButtonVariant.CLEAR}
                    data-testid="sidebar-toggle"
                    onClick={onToggle}
                    className={cls.collapseBtn}
                    aria-expanded={!collapsed}
                    aria-controls={SIDEBAR_NAV_ID}
                    aria-label={toggleLabel}
                    title={toggleLabel}
                >
                    <CollapseIcon className={cls.collapseIcon} aria-hidden />
                    {!collapsed && (
                        <span className={cls.collapseLabel}>
                            {t('Collapse')}
                        </span>
                    )}
                </Button>
            </footer>
        </section>
    );
});
