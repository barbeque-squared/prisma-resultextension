import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient, SomeModel } from './src/infra/prisma-client/client'
import prismaConfig from './prisma.config'

function resultExtension(...fields: (keyof SomeModel)[]) {
  return {
    needs: Object.fromEntries(fields.map((field) => [field, true])) as Record<keyof SomeModel, true>,
    compute: () => '',
  }
}

const numberOrUndefined = (value: string) => value === '' ? undefined : Number.parseInt(value)
const stringOrUndefined = (value: string) => value === '' ? undefined : value

const databaseUrl = new URL(prismaConfig.datasource?.url!)
const adapter = new PrismaMariaDb({
  host: databaseUrl.hostname,
  port: numberOrUndefined(databaseUrl.port),
  user: stringOrUndefined(databaseUrl.username),
  password: stringOrUndefined(databaseUrl.password),
  database: databaseUrl.pathname.replace(/^\//, ''),
})
const prisma = new PrismaClient({ adapter }).$extends({
  result: {
    someModel: {
      generated1: resultExtension('field01', 'field02', 'field03', 'field04'),
      generated2: resultExtension('field05', 'field06', 'field07', 'field08'),
      generated3: resultExtension('field09', 'field10', 'field11', 'field12'),
      generated4: resultExtension('field13', 'field14', 'field15', 'field16'),
      generated5: resultExtension('field14', 'field18', 'field19', 'field20'),
      generated6: resultExtension('field21', 'field22', 'field23', 'field24'),
    }
  }
})

// if table is empty, add some data
const count = await prisma.someModel.count()
if (count === 0) {
  for (let i = 0; i < 1000; i++) {
    await prisma.someModel.create({
      data: {
        id: i,
      }
    })
  }
}

const allFields: Partial<Record<keyof SomeModel, true>> = {
  field01: true, field02: true, field03: true, field04: true, field05: true, field06: true, field07: true, field08: true, field09: true, field10: true,
  field11: true, field12: true, field13: true, field14: true, field15: true, field16: true, field17: true, field18: true, field19: true, field20: true,
  field21: true, field22: true, field23: true, field24: true, field25: true, field26: true, field27: true, field28: true, field29: true, field30: true,
}

const times = 100
const take = 1000

// time without resultextension
const startWithoutExtension = Date.now()
for (let i = 0; i < times; i++) {
  await prisma.someModel.findMany({
    select: allFields,
    orderBy: { id: 'asc' },
    take,
  })
}
const timeWithoutResultExtension = Date.now() - startWithoutExtension
console.log(`${times}x${take} without resultextension took ${timeWithoutResultExtension}ms`)

// time with resultextension
const startWithExtension = Date.now()
for (let i = 0; i < times; i++) {
  await prisma.someModel.findMany({
    select: {
      ...allFields,
      generated1: true,
      generated2: true,
      generated3: true,
      generated4: true,
      generated5: true,
      generated6: true,
    },
    orderBy: { id: 'asc' },
    take,
  })
}
const timeWithResultExtension = Date.now() - startWithExtension
console.log(`${times}x${take} with resultextension took ${timeWithResultExtension}ms`)

process.exit(0)
