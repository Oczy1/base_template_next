import { Container, Title, Text, Button, Group, Center } from '@mantine/core'
import classes from '@/styles/NothingFound.module.css'
import { Illustration } from '@/components/libSvg/library'



export default function PageNotFound() {
    return (
        <Container className={classes.root}>
            <div className={classes.inner}>
                <Illustration className={classes.image} />
                <div className={classes.content}>
                    <Title className={classes.title}>
                        Упс, извините.</Title>
                    <Text c="dimmed" size="lg" ta="center" className={classes.description}>
                        Запрашиваемая страница не существует.Возможно она была удалена или в запросе был указан неверный адрес страницы.
                    </Text>
                    <Group justify="center">
                        <Button
                            radius='xl'
                            component='a'
                            href='/'
                            size='md'
                            color='blueBrand.6'>
                            Вернутся на главную страницу
                        </Button>
                    </Group>
                </div>
            </div>
        </Container>
    )
}