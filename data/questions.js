// 리눅스마스터 2급 1차 · 2026 출제경향 예상문제 (자체 제작, 실제 기출 아님)
window.EXAM_CONFIG = {"subjects": {"1": "리눅스의 이해", "2": "리눅스 설치", "3": "기본 명령어"}, "topics": [["intro", "개요·역사·구조"], ["install", "파티션·부팅"], ["account", "계정 관리"], ["file", "디렉터리·파일"], ["etc", "기타 명령어"]], "minutes": 60};
window.QUESTION_SETS = [
  { id: 'y2026-1', title: '2026 출제경향 예상문제', questions: [
 {
  "id": "y26a-1",
  "no": 1,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 리눅스 커널을 처음 개발하여 1991년에 공개한 사람으로 알맞은 것은?",
  "options": [
   "켄 톰슨",
   "앤드루 타넨바움",
   "리처드 스톨먼",
   "리누스 토르발스"
  ],
  "answer": 3,
  "explain": "**리누스 토르발스**가 1991년 헬싱키 대학 재학 중 커널 0.01을 공개했습니다. 스톨먼은 GNU 프로젝트, 켄 톰슨은 유닉스, 타넨바움은 MINIX를 만들었습니다."
 },
 {
  "id": "y26a-2",
  "no": 2,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 GNU 프로젝트와 자유 소프트웨어 재단(FSF)에 대한 설명으로 틀린 것은?",
  "options": [
   "완전히 자유로운 유닉스 호환 운영체제를 목표로 했다.",
   "리처드 스톨먼이 시작했다.",
   "리눅스 커널을 처음 개발한 단체이다.",
   "GPL 라이선스를 만들었다."
  ],
  "answer": 2,
  "explain": "리눅스 커널은 **리누스 토르발스 개인**이 만들었습니다. GNU는 1984년 스톨먼이 시작한 프로젝트로, 컴파일러(gcc)·셸(bash) 같은 도구를 제공해 리눅스 커널과 합쳐 GNU/Linux가 되었습니다."
 },
 {
  "id": "y26a-3",
  "no": 3,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 GPL 라이선스에 대한 설명으로 알맞은 것은?",
  "options": [
   "상업적 판매가 금지된다.",
   "수정한 프로그램을 배포하면 같은 GPL로 소스를 공개해야 한다.",
   "개인 사용자만 무료로 쓸 수 있다.",
   "프로그램을 수정해 배포할 때 소스 코드를 공개하지 않아도 된다."
  ],
  "answer": 1,
  "explain": "GPL은 **카피레프트** 라이선스라 파생물을 배포할 때 소스와 같은 권리를 함께 넘겨야 합니다. 판매는 금지되지 않습니다."
 },
 {
  "id": "y26a-4",
  "no": 4,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 리눅스의 특징으로 틀린 것은?",
  "options": [
   "마이크로 커널 구조라 모든 드라이버가 사용자 영역에서 동작한다.",
   "여러 사용자가 동시에 접속해 쓸 수 있다.",
   "여러 작업을 동시에 처리하는 멀티태스킹을 지원한다.",
   "커널 소스 코드가 공개되어 있다."
  ],
  "answer": 0,
  "explain": "리눅스는 **모놀리식 커널**에 필요할 때 모듈을 적재하는 구조입니다. 드라이버는 커널 영역에서 동작합니다. 다중 사용자·멀티태스킹·소스 공개는 모두 맞는 특징입니다."
 },
 {
  "id": "y26a-5",
  "no": 5,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 배포판과 그 계열의 연결이 틀린 것은?",
  "options": [
   "Ubuntu - Debian 계열",
   "openSUSE - Debian 계열",
   "Rocky Linux - Red Hat 계열",
   "Linux Mint - Ubuntu 계열"
  ],
  "answer": 1,
  "explain": "**openSUSE**는 독일 SUSE에서 시작한 독자 계열(RPM 패키지 사용)입니다. 나머지 연결은 맞습니다."
 },
 {
  "id": "y26a-6",
  "no": 6,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 사용자가 입력한 명령을 해석해 커널에 전달하는 역할을 하는 것으로 알맞은 것은?",
  "options": [
   "셸(Shell)",
   "디바이스 드라이버",
   "부트로더",
   "커널(Kernel)"
  ],
  "answer": 0,
  "explain": "**셸**은 사용자와 커널 사이에서 명령을 해석하는 명령 해석기입니다. 커널은 하드웨어와 프로세스·메모리를 직접 관리합니다."
 },
 {
  "id": "y26a-7",
  "no": 7,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 리눅스 디렉터리 구조에서 시스템 설정 파일이 모여 있는 디렉터리로 알맞은 것은?",
  "options": [
   "/usr",
   "/bin",
   "/var",
   "/etc"
  ],
  "answer": 3,
  "explain": "**/etc**에 passwd, fstab, hosts 같은 설정 파일이 모여 있습니다. /var는 로그처럼 자주 바뀌는 데이터, /usr는 프로그램과 라이브러리, /bin은 기본 명령이 있는 곳입니다."
 },
 {
  "id": "y26a-8",
  "no": 8,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 실행 중인 프로세스와 커널 정보를 파일 형태로 보여 주는 가상 파일 시스템 디렉터리로 알맞은 것은?",
  "options": [
   "/boot",
   "/dev",
   "/proc",
   "/opt"
  ],
  "answer": 2,
  "explain": "**/proc**는 디스크에 실제로 저장되지 않는 가상 파일 시스템으로, /proc/cpuinfo·/proc/meminfo처럼 커널 정보를 보여 줍니다. /dev는 장치 파일, /boot는 커널·부트로더, /opt는 추가 소프트웨어 위치입니다."
 },
 {
  "id": "y26a-9",
  "no": 9,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 오픈소스 라이선스 중 소스 공개 의무가 없는 허용적(permissive) 라이선스로 알맞은 것은?",
  "options": [
   "AGPL",
   "MIT",
   "LGPL",
   "GPL v3"
  ],
  "answer": 1,
  "explain": "**MIT**는 저작권 표시만 유지하면 수정·재배포·비공개 사용까지 허용합니다. GPL·LGPL·AGPL은 정도 차이는 있지만 소스 공개 의무가 있는 카피레프트 계열입니다."
 },
 {
  "id": "y26a-10",
  "no": 10,
  "subject": 1,
  "topic": "intro",
  "q": "다음 중 리눅스 커널 버전을 확인하는 명령으로 알맞은 것은?",
  "options": [
   "cat /etc/hostname",
   "uname -n",
   "uname -r",
   "hostname -v"
  ],
  "answer": 2,
  "explain": "**`uname -r`**은 커널 릴리스 버전을 보여 줍니다. -n은 호스트 이름, -a는 전체 정보입니다."
 },
 {
  "id": "y26a-11",
  "no": 11,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 MBR 방식 디스크에서 만들 수 있는 주(Primary) 파티션의 최대 개수로 알맞은 것은?",
  "options": [
   "2개",
   "8개",
   "128개",
   "4개"
  ],
  "answer": 3,
  "explain": "MBR은 파티션 테이블 공간이 작아 **주 파티션을 최대 4개**까지 만듭니다. 더 필요하면 하나를 확장 파티션으로 만들고 그 안에 논리 파티션을 둡니다. GPT는 기본 128개입니다."
 },
 {
  "id": "y26a-12",
  "no": 12,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 GPT 파티션 방식에 대한 설명으로 틀린 것은?",
  "options": [
   "주 파티션은 최대 4개까지만 만들 수 있다.",
   "파티션 테이블의 백업본을 디스크 끝에 저장한다.",
   "UEFI 환경에서 주로 사용한다.",
   "2TB가 넘는 디스크도 사용할 수 있다."
  ],
  "answer": 0,
  "explain": "주 파티션 4개 제한은 **MBR**의 특징입니다. GPT는 기본 128개 파티션을 지원하고, 2TB 이상 디스크와 백업 헤더를 지원합니다."
 },
 {
  "id": "y26a-13",
  "no": 13,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 물리 메모리가 부족할 때 디스크 공간을 메모리처럼 사용하는 영역으로 알맞은 것은?",
  "options": [
   "/boot",
   "swap",
   "/tmp",
   "/home"
  ],
  "answer": 1,
  "explain": "**스왑(swap)**은 메모리가 부족할 때 디스크를 임시 메모리로 쓰는 영역입니다. 파일 시스템이 아니라 별도의 스왑 영역으로 만들고 `mkswap`, `swapon`으로 활성화합니다."
 },
 {
  "id": "y26a-14",
  "no": 14,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 Rocky Linux 9를 설치할 때 기본으로 선택되는 파일 시스템으로 알맞은 것은?",
  "options": [
   "ext4",
   "ext3",
   "XFS",
   "Btrfs"
  ],
  "answer": 2,
  "explain": "RHEL·Rocky 7 이후 기본 파일 시스템은 **XFS**입니다. Ubuntu는 ext4가 기본이고, Btrfs는 openSUSE·Fedora의 기본입니다."
 },
 {
  "id": "y26a-15",
  "no": 15,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 ext4 파일 시스템의 특징으로 틀린 것은?",
  "options": [
   "저널링 기능을 지원한다.",
   "ext3와 하위 호환성이 있다.",
   "익스텐트(extent) 방식으로 큰 파일을 효율적으로 저장한다.",
   "저널링을 지원하지 않아 장애 복구가 느리다."
  ],
  "answer": 3,
  "explain": "ext4는 ext3에 이어 **저널링을 지원**합니다. 저널링이 없는 것은 ext2입니다."
 },
 {
  "id": "y26a-16",
  "no": 16,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 GRUB2의 설정을 바꾼 뒤 실제 설정 파일을 다시 생성하는 명령으로 알맞은 것은? (Rocky Linux 9 기준)",
  "options": [
   "grub2-mkconfig -o /boot/grub2/grub.cfg",
   "vi /boot/grub2/grub.cfg 후 저장",
   "grub-install /etc/default/grub",
   "lilo -v"
  ],
  "answer": 0,
  "explain": "GRUB2는 /etc/default/grub 등을 고친 뒤 **`grub2-mkconfig -o`**로 grub.cfg를 다시 만듭니다(우분투는 `update-grub`). grub.cfg를 직접 수정하는 것은 권장되지 않습니다."
 },
 {
  "id": "y26a-17",
  "no": 17,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 GRUB2의 사용자 설정(기본 부팅 항목, 대기 시간 등)을 지정하는 파일로 알맞은 것은?",
  "options": [
   "/etc/lilo.conf",
   "/boot/grub/menu.lst",
   "/etc/default/grub",
   "/etc/grub.conf"
  ],
  "answer": 2,
  "explain": "GRUB2의 사용자 설정은 **/etc/default/grub**의 GRUB_TIMEOUT, GRUB_DEFAULT 등으로 지정합니다. menu.lst·grub.conf는 옛 GRUB Legacy, lilo.conf는 LILO의 설정 파일입니다."
 },
 {
  "id": "y26a-18",
  "no": 18,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 시스템 전원을 켠 뒤의 부팅 순서로 알맞은 것은?",
  "options": [
   "BIOS/UEFI → 부트로더 → 커널 → systemd",
   "커널 → BIOS/UEFI → 부트로더 → systemd",
   "BIOS/UEFI → 커널 → 부트로더 → systemd",
   "부트로더 → BIOS/UEFI → systemd → 커널"
  ],
  "answer": 0,
  "explain": "펌웨어(**BIOS/UEFI**)가 하드웨어를 점검하고 **부트로더(GRUB2)**를 불러오면, 부트로더가 **커널**을 메모리에 올리고 커널이 첫 프로세스 **systemd**를 실행합니다."
 },
 {
  "id": "y26a-19",
  "no": 19,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 하드디스크 장치 이름에 대한 설명으로 알맞은 것은?",
  "options": [
   "파티션 번호는 0부터 시작한다.",
   "두 번째 SATA 디스크는 /dev/sda1이다.",
   "첫 번째 NVMe 디스크는 /dev/hda이다.",
   "첫 번째 SATA 디스크의 두 번째 파티션은 /dev/sda2이다."
  ],
  "answer": 3,
  "explain": "SATA·SCSI 디스크는 /dev/sd**a**, sd**b** 순서이고 파티션 번호는 1부터 붙어 **/dev/sda2**가 첫 디스크의 두 번째 파티션입니다. NVMe는 /dev/nvme0n1p1 형식, hda는 옛 IDE 방식입니다."
 },
 {
  "id": "y26a-20",
  "no": 20,
  "subject": 2,
  "topic": "install",
  "q": "다음 중 리눅스를 설치할 때 반드시 필요한 최소 파티션 구성으로 가장 알맞은 것은?",
  "options": [
   "/usr와 swap",
   "/와 swap",
   "/와 /home",
   "/boot와 /var"
  ],
  "answer": 1,
  "explain": "최소 구성은 **루트(/)와 swap**입니다. swap은 메모리가 넉넉하면 생략할 수도 있지만 시험에서는 / + swap을 최소 구성으로 봅니다. (UEFI라면 /boot/efi도 필요합니다)"
 },
 {
  "id": "y26a-21",
  "no": 21,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 /etc/passwd 파일의 필드 순서로 알맞은 것은?",
  "options": [
   "사용자명:암호:UID:GID:설명:홈 디렉터리:로그인 셸",
   "사용자명:암호:GID:UID:설명:홈 디렉터리:로그인 셸",
   "UID:사용자명:암호:GID:설명:로그인 셸:홈 디렉터리",
   "사용자명:UID:GID:암호:홈 디렉터리:설명:로그인 셸"
  ],
  "answer": 0,
  "explain": "/etc/passwd 한 줄은 **사용자명:x:UID:GID:설명:홈:셸** 7개 필드입니다. 암호 자리의 x는 실제 암호가 /etc/shadow에 있다는 뜻입니다."
 },
 {
  "id": "y26a-22",
  "no": 22,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 암호화된 사용자 비밀번호와 비밀번호 만료 정보가 저장된 파일로 알맞은 것은?",
  "options": [
   "/etc/login.defs",
   "/etc/passwd",
   "/etc/shadow",
   "/etc/group"
  ],
  "answer": 2,
  "explain": "**/etc/shadow**에 암호 해시와 마지막 변경일·최대 사용 기간 등이 저장되고 root만 읽을 수 있습니다. /etc/login.defs는 계정 생성 기본값 설정 파일입니다."
 },
 {
  "id": "y26a-23",
  "no": 23,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 ihd 사용자를 기존 그룹은 유지한 채 wheel 그룹에 추가하는 명령으로 알맞은 것은?",
  "options": [
   "usermod -G wheel ihd",
   "usermod -g wheel ihd",
   "groupadd ihd wheel",
   "usermod -aG wheel ihd"
  ],
  "answer": 3,
  "explain": "**-a(append)와 -G**를 같이 써야 기존 보조 그룹을 유지하며 추가됩니다. -G만 쓰면 보조 그룹이 wheel 하나로 바뀌고, -g는 기본 그룹을 바꿉니다."
 },
 {
  "id": "y26a-24",
  "no": 24,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 사용자 계정을 삭제하면서 홈 디렉터리까지 함께 지우는 명령으로 알맞은 것은?",
  "options": [
   "deluser -h ihd",
   "userdel -r ihd",
   "rm -rf ihd",
   "userdel ihd"
  ],
  "answer": 1,
  "explain": "**`userdel -r`**은 계정과 함께 홈 디렉터리·메일 스풀까지 지웁니다. 옵션 없이 쓰면 계정 정보만 지우고 홈 디렉터리는 남습니다."
 },
 {
  "id": "y26a-25",
  "no": 25,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 사용자의 UID, GID, 소속 그룹을 한 번에 확인하는 명령으로 알맞은 것은?",
  "options": [
   "w",
   "id",
   "who",
   "last"
  ],
  "answer": 1,
  "explain": "**id**는 uid·gid·groups를 출력합니다. who·w는 현재 로그인한 사용자, last는 로그인 기록을 보여 줍니다."
 },
 {
  "id": "y26a-26",
  "no": 26,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 su 명령에 대한 설명으로 알맞은 것은?",
  "options": [
   "`su -`는 대상 사용자의 로그인 환경(환경 변수, 홈 디렉터리)까지 불러온다.",
   "su 뒤에 사용자명을 생략하면 오류가 난다.",
   "su는 root만 실행할 수 있다.",
   "`su`와 `su -`는 완전히 같다."
  ],
  "answer": 0,
  "explain": "**`su -`**는 대상 사용자로 새로 로그인한 것처럼 환경을 바꿉니다. `su`만 쓰면 현재 환경 변수와 디렉터리를 유지합니다. 사용자명을 생략하면 root로 전환합니다."
 },
 {
  "id": "y26a-27",
  "no": 27,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 ihd 사용자의 비밀번호 만료 정보를 확인하는 명령으로 알맞은 것은?",
  "options": [
   "chage -E ihd",
   "passwd -e ihd",
   "usermod -l ihd",
   "chage -l ihd"
  ],
  "answer": 3,
  "explain": "**`chage -l`**은 마지막 변경일, 만료일 등 비밀번호 사용 기간 정보를 보여 줍니다. passwd -e는 즉시 만료, usermod -l은 계정 이름 변경입니다."
 },
 {
  "id": "y26a-28",
  "no": 28,
  "subject": 3,
  "topic": "account",
  "q": "다음 중 ihd 사용자의 계정을 잠가 로그인하지 못하게 하는 명령으로 알맞은 것은?",
  "options": [
   "passwd -d ihd",
   "passwd -u ihd",
   "passwd -l ihd",
   "passwd -S ihd"
  ],
  "answer": 2,
  "explain": "**`passwd -l`**(lock)이 잠금, -u(unlock)가 해제입니다. -d는 비밀번호를 없애고, -S는 상태를 보여 줍니다."
 },
 {
  "id": "y26a-29",
  "no": 29,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 숨김 파일까지 포함해 자세한 목록을 출력하는 명령으로 알맞은 것은?",
  "options": [
   "ls -d",
   "ls -R",
   "ls -al",
   "ls -l"
  ],
  "answer": 2,
  "explain": "**-a**는 .으로 시작하는 숨김 파일까지, **-l**은 권한·소유자·크기 등 자세한 정보를 보여 줍니다. -R은 하위 디렉터리까지 재귀적으로, -d는 디렉터리 자체 정보입니다."
 },
 {
  "id": "y26a-30",
  "no": 30,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 상위 디렉터리가 없어도 한 번에 a/b/c 디렉터리를 만드는 명령으로 알맞은 것은?",
  "options": [
   "mkdir -r a/b/c",
   "md a/b/c",
   "mkdir a/b/c",
   "mkdir -p a/b/c"
  ],
  "answer": 3,
  "explain": "**`mkdir -p`**는 필요한 상위 디렉터리를 함께 만듭니다. 옵션 없이 쓰면 a/b가 없을 때 오류가 납니다."
 },
 {
  "id": "y26a-31",
  "no": 31,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 디렉터리를 하위 내용까지 통째로 복사하는 명령으로 알맞은 것은?",
  "options": [
   "cp -r src dst",
   "mv -r src dst",
   "cp -i src dst",
   "cp -f src dst"
  ],
  "answer": 0,
  "explain": "디렉터리 복사는 **-r(-R) 재귀 옵션**이 필요합니다. -i는 덮어쓰기 전 확인, -f는 강제 덮어쓰기입니다."
 },
 {
  "id": "y26a-32",
  "no": 32,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 파일 이름을 바꿀 때 사용하는 명령으로 알맞은 것은?",
  "options": [
   "rename -c",
   "mv",
   "cp",
   "ln"
  ],
  "answer": 1,
  "explain": "리눅스에는 이름 변경 전용 명령 대신 **mv**로 이동하면서 이름을 바꿉니다. 예: `mv old.txt new.txt`"
 },
 {
  "id": "y26a-33",
  "no": 33,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 비어 있지 않은 디렉터리를 하위 내용까지 확인 없이 삭제하는 명령으로 알맞은 것은?",
  "options": [
   "rm dir",
   "rmdir dir",
   "rm -rf dir",
   "rm -i dir"
  ],
  "answer": 2,
  "explain": "**`rm -rf`**는 재귀적으로(-r) 강제로(-f) 지웁니다. rmdir은 빈 디렉터리만 지울 수 있습니다."
 },
 {
  "id": "y26a-34",
  "no": 34,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 touch 명령에 대한 설명으로 알맞은 것은?",
  "options": [
   "파일을 압축한다.",
   "파일이 없으면 빈 파일을 만들고, 있으면 수정 시간을 현재로 바꾼다.",
   "파일 권한을 바꾼다.",
   "파일 내용을 화면에 출력한다."
  ],
  "answer": 1,
  "explain": "**touch**는 빈 파일 생성 또는 타임스탬프 갱신에 씁니다."
 },
 {
  "id": "y26a-35",
  "no": 35,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 /etc/hosts 파일을 가리키는 심볼릭 링크 h를 만드는 명령으로 알맞은 것은?",
  "options": [
   "ln -s /etc/hosts h",
   "ln /etc/hosts h",
   "link -s h /etc/hosts",
   "ln -s h /etc/hosts"
  ],
  "answer": 0,
  "explain": "심볼릭 링크는 **`ln -s 원본 링크이름`** 순서입니다. -s가 없으면 하드 링크가 만들어집니다."
 },
 {
  "id": "y26a-36",
  "no": 36,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 현재 작업 중인 디렉터리의 절대 경로를 출력하는 명령으로 알맞은 것은?",
  "options": [
   "dirname",
   "whereis",
   "cd ~",
   "pwd"
  ],
  "answer": 3,
  "explain": "**pwd**(print working directory)는 현재 위치의 절대 경로를 보여 줍니다. `cd ~`는 홈으로 이동, whereis는 명령의 실행 파일·매뉴얼 위치를 찾습니다."
 },
 {
  "id": "y26a-37",
  "no": 37,
  "subject": 3,
  "topic": "file",
  "q": "다음 중 파일 a.txt의 허가권을 rw-r----- 로 바꾸는 명령으로 알맞은 것은?",
  "options": [
   "chmod 460 a.txt",
   "chmod 644 a.txt",
   "chmod 640 a.txt",
   "chmod 604 a.txt"
  ],
  "answer": 2,
  "explain": "rw-=6, r--=4, ---=0 이므로 **640**입니다."
 },
 {
  "id": "y26a-38",
  "no": 38,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 파일에서 error라는 문자열이 들어간 줄을 대소문자 구분 없이 찾는 명령으로 알맞은 것은?",
  "options": [
   "grep -c error app.log",
   "grep -i error app.log",
   "grep -v error app.log",
   "grep -n error app.log"
  ],
  "answer": 1,
  "explain": "**-i**는 대소문자 무시입니다. -v는 일치하지 않는 줄, -c는 일치한 줄 수, -n은 줄 번호 표시입니다."
 },
 {
  "id": "y26a-39",
  "no": 39,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 로그 파일에 새로 추가되는 내용을 실시간으로 계속 보는 명령으로 알맞은 것은?",
  "options": [
   "tail -f /var/log/messages",
   "head -f /var/log/messages",
   "cat -f /var/log/messages",
   "less -n /var/log/messages"
  ],
  "answer": 0,
  "explain": "**`tail -f`**는 파일 끝을 계속 지켜보며 새 줄을 출력합니다. Ctrl+C로 멈춥니다. head는 파일 앞부분을 봅니다."
 },
 {
  "id": "y26a-40",
  "no": 40,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 파일의 줄 수만 출력하는 명령으로 알맞은 것은?",
  "options": [
   "nl -c",
   "wc -w",
   "wc -c",
   "wc -l"
  ],
  "answer": 3,
  "explain": "wc의 **-l은 줄 수**, -w는 단어 수, -c는 바이트 수입니다."
 },
 {
  "id": "y26a-41",
  "no": 41,
  "subject": 3,
  "topic": "etc",
  "q": "다음 명령의 실행 결과로 알맞은 것은?",
  "options": [
   "/root",
   "root",
   "0",
   "x"
  ],
  "answer": 1,
  "explain": "`cut -d: -f1`은 콜론을 구분자로 **첫 번째 필드**를 잘라냅니다. passwd의 첫 줄 첫 필드는 사용자명 **root**입니다.",
  "code": "$ head -1 /etc/passwd | cut -d: -f1"
 },
 {
  "id": "y26a-42",
  "no": 42,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 파일의 내용을 정렬한 뒤 중복된 줄을 제거하는 명령으로 알맞은 것은?",
  "options": [
   "sort list.txt | uniq",
   "sort -n list.txt",
   "uniq list.txt | sort -r",
   "cut -u list.txt"
  ],
  "answer": 0,
  "explain": "**uniq는 붙어 있는 중복 줄만** 없애므로 먼저 sort로 정렬해야 합니다. `sort -u`도 같은 결과입니다."
 },
 {
  "id": "y26a-43",
  "no": 43,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 /home 디렉터리를 gzip으로 압축해 home.tar.gz로 묶는 명령으로 알맞은 것은?",
  "options": [
   "gzip -r home.tar.gz /home",
   "tar cvjf home.tar.gz /home",
   "tar xvzf home.tar.gz /home",
   "tar cvzf home.tar.gz /home"
  ],
  "answer": 3,
  "explain": "**c(create) z(gzip) f(파일명)**입니다. x는 풀기, j는 bzip2 압축입니다."
 },
 {
  "id": "y26a-44",
  "no": 44,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 명령의 사용법과 옵션을 설명하는 온라인 매뉴얼을 보는 명령으로 알맞은 것은?",
  "options": [
   "info -m",
   "doc",
   "man",
   "help -all"
  ],
  "answer": 2,
  "explain": "**man 명령이름**으로 매뉴얼 페이지를 봅니다. 셸 내장 명령은 `help`, GNU 도구의 자세한 문서는 `info`로도 볼 수 있습니다."
 },
 {
  "id": "y26a-45",
  "no": 45,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 실행할 명령의 실행 파일 경로를 PATH에서 찾아 보여 주는 명령으로 알맞은 것은?",
  "options": [
   "find",
   "which",
   "locate -p",
   "pwd"
  ],
  "answer": 1,
  "explain": "**which**는 PATH 환경 변수에 있는 디렉터리에서 실행 파일 위치를 찾습니다. 예: `which ls` → /usr/bin/ls"
 },
 {
  "id": "y26a-46",
  "no": 46,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 10분 뒤에 시스템을 종료하는 명령으로 알맞은 것은?",
  "options": [
   "poweroff -t 10m",
   "halt +10",
   "shutdown -h +10",
   "shutdown -r 10"
  ],
  "answer": 2,
  "explain": "**`shutdown -h +분`**은 지정 시간 뒤 종료, -r은 재부팅입니다. 예약을 취소하려면 `shutdown -c`."
 },
 {
  "id": "y26a-47",
  "no": 47,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 이전에 입력한 명령 목록을 확인하는 명령으로 알맞은 것은?",
  "options": [
   "history",
   "jobs",
   "fc -s",
   "last"
  ],
  "answer": 0,
  "explain": "**history**는 셸에 입력한 명령 목록을 번호와 함께 보여 줍니다. jobs는 작업 목록, last는 로그인 기록입니다."
 },
 {
  "id": "y26a-48",
  "no": 48,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 화면 단위로 파일을 보며 앞뒤로 이동과 검색이 가능한 명령으로 가장 알맞은 것은?",
  "options": [
   "tac",
   "echo",
   "cat",
   "less"
  ],
  "answer": 3,
  "explain": "**less**는 위아래로 이동하고 `/단어`로 검색할 수 있습니다. more는 주로 앞으로만, cat은 한 번에 전체 출력, tac은 거꾸로 출력합니다."
 },
 {
  "id": "y26a-49",
  "no": 49,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 systemd 기반 시스템에서 sshd 서비스가 부팅할 때 자동으로 시작되도록 설정하는 명령으로 알맞은 것은?",
  "options": [
   "chkconfig sshd start",
   "systemctl start sshd",
   "service sshd on",
   "systemctl enable sshd"
  ],
  "answer": 3,
  "explain": "**`systemctl enable`**은 부팅 시 자동 시작을 등록하고, start는 지금 한 번 시작합니다. 둘 다 하려면 `systemctl enable --now sshd`."
 },
 {
  "id": "y26a-50",
  "no": 50,
  "subject": 3,
  "topic": "etc",
  "q": "다음 중 현재 디렉터리 아래에서 이름이 .log로 끝나는 파일을 찾는 명령으로 알맞은 것은?",
  "options": [
   "find -type *.log .",
   "find . -name \"*.log\"",
   "grep -r .log .",
   "ls -find *.log"
  ],
  "answer": 1,
  "explain": "**`find 위치 -name \"패턴\"`** 형식이고, 와일드카드가 셸에서 먼저 풀리지 않도록 따옴표로 감쌉니다."
 }
] }
];
