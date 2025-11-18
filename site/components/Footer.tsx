import { Anchor, Container, Group } from '@mantine/core'
import classes from '@/styles/component/Footer.module.css'
import { Logo } from './libSvg/library'

const links = [
    { link: '#', label: 'Contact' },
    { link: '#', label: 'Privacy' },
    { link: '#', label: 'Blog' },
    { link: '#', label: 'Careers' },
];

export function Footer() {
    const items = links.map((link) => (
        <Anchor<'a'>
            c="dimmed"
            key={link.label}
            href={link.link}
            onClick={(event) => event.preventDefault()}
            size="sm"
        >
            {link.label}
        </Anchor>
    ));

    return (
        <div className={classes.footer}>
            <Container size='xl' className={classes.inner}>
                <Logo size={28} />
                <Group className={classes.links}>{items}</Group>
            </Container>
        </div>
    );
}