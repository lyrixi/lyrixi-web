import React, { useState } from 'react'
import { Page, Divider, TabBar, Icon, Icons, type TabBarItem } from 'lyrixi-web'

export default function TabBarSlideDemo() {
  const list = [
    {
      id: 'Fruit',
      name: 'Fruit'
    },
    { id: 'Vegetable', name: 'Vegetable' },
    { id: 'Animal', name: 'Animal' }
  ]
  const [value, setValue] = useState<TabBarItem>({ name: 'Vegetable', id: 'Vegetable' })

  function handleChange(next: TabBarItem) {
    setValue(next)
  }
  return (
    <Page>
      <Page.Main style={{ backgroundColor: 'white' }}>
        <Divider>Common</Divider>
        <TabBar.Slide
          list={[
            {
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              id: 'Vegetable',
              name: 'Vegetable'
            },
            { id: 'Animal', name: 'Animal' }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Disabled Item</Divider>
        <TabBar.Slide
          list={[
            {
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              id: 'Vegetable',
              name: 'Vegetable',
              disabled: true
            },
            { id: 'Animal', name: 'Animal' }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Disabled</Divider>
        <TabBar.Slide
          disabled
          list={[
            {
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              id: 'Vegetable',
              name: 'Vegetable'
            },
            { id: 'Animal', name: 'Animal' }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Icon</Divider>
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Icon Size & Color</Divider>
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              iconSize: 's',
              iconColor: 'primary',
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              iconSvg: Icons.FileText,
              iconSize: 's',
              iconColor: 'success',
              id: 'Vegetable',
              name: 'Vegetable'
            },
            {
              iconSvg: Icons.FileText,
              iconSize: 's',
              iconColor: 'danger',
              id: 'Animal',
              name: 'Animal'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Icon Render</Divider>
        <TabBar.Slide
          list={[
            {
              id: 'Fruit',
              name: 'Fruit',
              iconRender: ({ checked }) => (
                <Icon svg={Icons.FileText} size="xs" color={checked ? 'primary' : 'default'} />
              )
            },
            {
              id: 'Vegetable',
              name: 'Vegetable',
              iconRender: ({ checked }) => (
                <Icon svg={Icons.FileText} size="xs" color={checked ? 'primary' : 'default'} />
              )
            },
            {
              id: 'Animal',
              name: 'Animal',
              iconRender: ({ checked }) => (
                <Icon svg={Icons.FileText} size="xs" color={checked ? 'primary' : 'default'} />
              )
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Content</Divider>
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit',
              description: 'description',
              // eslint-disable-next-line
              contentRender: ({ checked }) => (
                <div className="lyrixi-tabbar-group-tab-content">content</div>
              )
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable',
              description: 'description',
              // eslint-disable-next-line
              contentRender: ({ checked }) => (
                <div className="lyrixi-tabbar-group-tab-content">content</div>
              )
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal',
              description: 'description',
              // eslint-disable-next-line
              contentRender: ({ checked }) => (
                <div className="lyrixi-tabbar-group-tab-content">content</div>
              )
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Description Top</Divider>
        <TabBar.Slide
          descriptionPlacement="top"
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal',
              description: 'description'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Size</Divider>
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal',
              description: 'description'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
          size="s"
        />
        <br />
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal',
              description: 'description'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
          size="m"
        />
        <br />
        <TabBar.Slide
          list={[
            {
              iconSvg: Icons.FileText,
              id: 'Fruit',
              name: 'Fruit',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Vegetable',
              name: 'Vegetable',
              description: 'description'
            },
            {
              iconSvg: Icons.FileText,
              id: 'Animal',
              name: 'Animal',
              description: 'description'
            }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
          size="l"
        />

        <Divider>Radius</Divider>
        <TabBar.Slide
          radius="m"
          list={list}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />
        <br />
        <TabBar.Slide
          radius="xl"
          list={list}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />
        <br />
        <TabBar.Slide
          radius="20px"
          list={list}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>CheckedStyle</Divider>
        <TabBar.Slide
          list={list}
          value={value}
          checkedStyle={{ backgroundColor: 'var(--lyrixi-color-primary)', color: 'white' }}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Placeholder</Divider>
        <TabBar.Slide
          list={[
            {
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              id: 'Vegetable',
              placeholder: 'Select'
            },
            { id: 'Animal', name: 'Animal' }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>Block</Divider>
        <TabBar.Slide
          block
          list={list}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />

        <Divider>OverFlow</Divider>
        <TabBar.Slide
          list={[
            {
              id: 'Fruit',
              name: 'Fruit'
            },
            {
              id: 'Vegetable',
              name: 'Vegetable Vegetable Vegetable Vegetable Vegetable Vegetable Vegetable Vegetable '
            },
            { id: 'Animal', name: 'Animal' }
          ]}
          value={value}
          onChange={(newValue) => {
            console.log(newValue)
            handleChange(newValue)
          }}
        />
      </Page.Main>
    </Page>
  )
}
