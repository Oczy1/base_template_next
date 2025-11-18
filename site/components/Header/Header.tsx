import { useState } from 'react';
import { Burger, Container, Group } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from '@/styles/component/Header.module.css'
import { Logo } from '../libSvg/library';

const links = [
    { link: '/about', label: 'Features' },
    { link: '/pricing', label: 'Pricing' },
    { link: '/learn', label: 'Learn' },
    { link: '/community', label: 'Community' },
];

interface HeaderProps {
    burgerOpened: boolean
    burgerToggle: () => void
}

export function Header(props: HeaderProps) {
    const [active, setActive] = useState(links[0].link);

    const items = links.map((link) => (
        <a
            key={link.label}
            href={link.link}
            className={classes.link}
            data-active={active === link.link || undefined}
            onClick={(event) => {
                event.preventDefault();
                setActive(link.link);
            }}
        >
            {link.label}
        </a>
    ));

    return (
        <header className={classes.header}>
            <Container size="xl" className={classes.inner}>
                <Group align='center' w='100%' justify='space-between'>
                    <a href='/' className={classes.logo}>
                        <Logo size={28} />
                    </a>
                    <Group gap={5} visibleFrom="xs">
                        {items}
                    </Group>
                    <Burger opened={props.burgerOpened} onClick={props.burgerToggle} hiddenFrom="xs" size="sm" />
                </Group>
            </Container>
        </header>
    );
}