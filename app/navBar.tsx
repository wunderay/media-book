import { AppBar, Toolbar, IconButton, Button, InputBase, Paper } from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import Link from "next/link";

export default function NavBar() {
    return <div>
        <AppBar position="static">
            <Toolbar>
                <Link href={"/"}>

                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                    >
                        <MenuIcon />
                    </IconButton>
                </Link>
                <Link href={"/view"}>
                    <Button color="inherit">Photos</Button>
                </Link>
                <Link href={"/tags"}>
                    <Button color="inherit">Tags</Button>
                </Link>
                <Link href={"/album"}>
                    <Button color="inherit">Albums</Button>
                </Link>
                <Link href={"/upload"}>
                    <Button color="inherit">Upload</Button>
                </Link>
                <Paper
                    component="form"
                    sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
                >
                    <InputBase
                        sx={{ ml: 1, flex: 1 }}
                        placeholder="Search"
                        inputProps={{ 'aria-label': 'search google maps' }}
                    />
                    <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
                        <SearchIcon />
                    </IconButton>
                </Paper>
            </Toolbar>
        </AppBar>
    </div>
}