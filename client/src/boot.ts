import {openShell,wantsShell} from './platform/shell'

if (wantsShell()) openShell()
else void import('./main')
